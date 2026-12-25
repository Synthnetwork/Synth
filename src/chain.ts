import { createPublicClient, erc20Abi, http, type Address } from 'viem';
import { q, tx } from './db.js';
import { env } from './env.js';
import { VAULT, act, fmtUsd, loopOwner, move } from './ledger.js';
import { now } from './util.js';

export const chainClient = () => createPublicClient({ transport: http(env.RPC_URL) });
export const loopOnchain = () => !!env.LOOP_MNEMONIC;

const STEP = 2_000n; // blocks per eth_getLogs call; public RPCs reject large ranges

/**
 * Credit USDC that arrived at Loop fee addresses (e.g. a coin's trading fees).
 * Walks forward from the saved cursor to head minus confirmations, so each block is read once.
 * The money stays at the Loop address on-chain; the operator sweeps it to the treasury.
 */
export async function scanLoopDeposits(client = chainClient(), head?: bigint) {
  if (!loopOnchain()) return 0;
  const safe = (head ?? (await client.getBlockNumber())) - BigInt(env.CONFIRMATIONS) + 1n;
  const [cur] = await q("SELECT value FROM cursors WHERE name='loop_deposits'");
  if (!cur) { // first run: start from now, there is nothing older to find for addresses we just made
    await q("INSERT INTO cursors (name, value) VALUES ('loop_deposits', $1) ON CONFLICT (name) DO NOTHING", [Number(safe)]);
    return 0;
  }
  const loops = await q('SELECT id, user_id, name, address FROM loops WHERE address IS NOT NULL');
  const byAddr = new Map(loops.map((l) => [l.address, l]));
  let from = BigInt(cur.value) + 1n, credited = 0;
  while (from <= safe) {
    const to = from + STEP - 1n < safe ? from + STEP - 1n : safe;
    for (let i = 0; i < loops.length; i += 100) {
      const logs = await client.getLogs({
        address: env.USDC as Address, event: erc20Abi.find((x) => x.type === 'event' && x.name === 'Transfer')!,
        args: { to: loops.slice(i, i + 100).map((l) => l.address as Address) }, fromBlock: from, toBlock: to,
      });
      for (const log of logs) {
        const l = byAddr.get(log.args.to!.toLowerCase());
        const amount = Number(log.args.value ?? 0n);
        if (!l || !amount) continue;
        await tx(async (t) => {
          const r = await t.query('INSERT INTO loop_deposits (tx_hash, log_index, loop_id, amount, block, at) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT DO NOTHING RETURNING loop_id',
            [log.transactionHash, log.logIndex, l.id, amount, Number(log.blockNumber), now()]);
          if (!r.rows.length) return;
          await move(t, VAULT, loopOwner(l.id), 'USD', amount, 'loop_fees', log.transactionHash!);
          await t.query('UPDATE loops SET fees_received = fees_received + $2 WHERE id=$1', [l.id, amount]);
          await act(t, l.user_id, 'loop', `Loop "${l.name}" received ${fmtUsd(amount)} in fees`);
          credited += amount;
        });
      }
    }
    await q("UPDATE cursors SET value=$1 WHERE name='loop_deposits'", [Number(to)]);
    from = to + 1n;
  }
  return credited;
}
