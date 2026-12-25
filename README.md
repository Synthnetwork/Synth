# Synth

A marketplace for AI model credits you can own. Credits trade on an order book and can be swapped, rented, lent, leased or used for long/short positions. Prompts are encrypted on your device and opened in server memory for a single request: Synth keeps no copy, and the model provider still reads the prompt to answer it. "Loop" wallets give AI agents an OpenAI-compatible API with their own key, balance and daily limit.

Live: [synthnet.work](https://synthnet.work) · App: [app.synthnet.work](https://app.synthnet.work) · $SYNTH on Ink: `0x6fd670881a5379be3658387dc5393bf3ccd29548`

## Install as an app

On Windows, macOS and Linux, open [app.synthnet.work](https://app.synthnet.work) in Chrome or Edge and click the install icon in the address bar (or **Install app** in the account menu). Synth then opens in its own window from the Start menu, Dock or app launcher. Browser wallet extensions keep working.

## Run locally

```powershell
npm install
copy .env.example .env   # optional, everything has a default
npm start                # http://localhost:8787 (.env is loaded automatically)
npm test                 # 54 tests: PGlite, real pg driver, Privy, OpenRouter, Anthropic, on-chain scanner, frontend contract
```

- Without `DATABASE_URL`: embedded Postgres (PGlite) in `./data/pg`. The schema is created from `src/schema.sql`.
- Without `OPENROUTER_API_KEY` / `ANTHROPIC_API_KEY`: models from that provider answer with an offline echo (`live:false`; the frontend shows "Test responder").
- `STATIC_DIR=path/to/frontend` serves a frontend from the same origin (SPA fallback to `index.html`).
- The Synth frontend lives in `web/` with no build step: `web/app` is the app (`STATIC_DIR=web/app`, app.synthnet.work) and `web/site` is the static landing page for synthnet.work. Caddy serves the landing page and forwards `/api/config` to the API for the price table.

## Lease

Buy credits from the vault at a price locked for 30, 90 or 180 days (0%, 3% or 6% off list; set in `LEASE_TERMS` in `src/routes/earn.ts`). Leased credits are for inference only, are spent first, and any remainder expires at the end of the term.

| Method | Path | Body |
|---|---|---|
| POST | `/api/leases/quote` | `{model, qty, termDays: 30\|90\|180}` -> `{price, cost, discountBps, list, ends_at}` |
| POST | `/api/leases` | same as quote; pays `cost` from the USD balance |
| GET | `/api/leases/mine` | `[{id, model, qty, used, left, paid, termDays, ends_at, status}]` |

`/api/config` includes `leaseTerms`; remaining lease credits are counted in `/api/me` -> `rented`.

## Mainnet (Base)

1. `npm run keys`, paste the output into `.env` and keep an offline backup:
   - `SEAL_PRIVATE_KEY`: if lost, sealed chats can no longer be opened.
   - `LOOP_MNEMONIC`: if lost, the USDC held at Loop addresses is lost too.
2. Fill in `.env`:
   ```
   NETWORK=base
   APP_ENV=mainnet
   AUTH_MODE=privy
   PRIVY_APP_ID=...
   PRIVY_VERIFICATION_KEY="-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----"
   DATABASE_URL=postgres://...
   TREASURY_ADDRESS=0x...        # operator wallet that receives USDC deposits
   OPENROUTER_API_KEY=sk-or-...
   ANTHROPIC_API_KEY=sk-ant-...  # Claude; keep the key on the server only
   APP_ORIGIN=https://app.example.com
   RPC_URL=https://...           # a paid RPC; the public Base RPC is rate limited
   ```
3. `npm start`. The server **refuses to start** if any of these are missing or wrong: Privy, Postgres, treasury, seal key, OpenRouter key, Anthropic key, an `ADMIN_TOKEN` of at least 32 characters, an `APP_ORIGIN` other than `*`, chain 8453.

### Risk limits

- **A chat can never cost more than its hold.** Credits are held for the UTF-8 byte length of the prompt plus `MAX_TOKENS_PER_REQUEST`, a hard upper bound for every model's tokenizer, including non-English text.
- **Mark price for long/short.** The 1-hour VWAP is used only when order-book volume reaches `MARK_MIN_VOLUME`. Otherwise the bid/ask midpoint is used, and with an empty book the middle of the price band. Self-trades cannot happen.
- **What the vault can pay out to open positions** per model is capped by `POSITION_CAP_USD`. Above it users get a 409 `position_cap`.
- **Model requests** time out after 120 seconds. Provider errors are not charged.

On mainnet the faucet turns off, deposits need 3 confirmations, and `/api/config` sends `env:"mainnet"` so the frontend hides the "test balances" note.

### Money in and out

- **Deposits.** A user sends USDC from a linked wallet to `TREASURY_ADDRESS`, then the frontend calls `POST /api/deposits/verify {txHash}`. The server reads the receipt from the chain; each transaction is credited once.
- **Loop fees.** Each Loop has its own USDC address derived from `LOOP_MNEMONIC` (index = Loop number). The server scans incoming transfers every 30 seconds and credits the Loop balance. The USDC stays at that address until the operator sweeps it to the treasury.
- **Withdrawals** are paid by the operator: `GET /admin/withdrawals`, send the USDC, then `POST /admin/withdrawals/:id/paid` (or `/rejected`, which refunds the balance) with the `x-admin-token` header.

## Example (dev mode)

```bash
B=http://localhost:8787
T=$(curl -s -X POST $B/api/auth/dev -H 'content-type: application/json' -d '{"name":"alice"}' | jq -r .token)
H="authorization: Bearer $T"
curl -s -X POST $B/api/faucet -H "$H"
curl -s -X POST $B/api/orders -H "$H" -H 'content-type: application/json' -d '{"model":"deepseek-v3","side":"buy","type":"market","qty":1000000}'
curl -s -X POST $B/api/loops -H "$H" -H 'content-type: application/json' -d '{"name":"agent","model":"deepseek-v3","dailyLimitUsd":5}'
# then with the Loop key (OpenAI format):
curl -s $B/v1/chat/completions -H "authorization: Bearer sk_loop_..." -H 'content-type: application/json' -d '{"messages":[{"role":"user","content":"Hello"}]}'
```

`POST /api/infer` needs a sealed envelope from the client; see `test/client.ts`, which matches the browser client exactly.

## Layout

| File | Contents |
|---|---|
| `src/env.ts` | Network presets (`base`, `base-sepolia`) and mainnet checks |
| `src/schema.sql` | Tables and the model seed |
| `src/ledger.ts` | Available/locked balances, ledger, activity feed; rejects negative balances |
| `src/market.ts` | Order book; issue at `list`, redeem at `floor`; swap; mark (1-hour VWAP); charts |
| `src/seal.ts` | ECDH P-256, HKDF-SHA256, AES-256-GCM |
| `src/chain.ts` | Scanner for USDC sent to Loop addresses |
| `src/routes/*` | account (config, auth, me, faucet, wallet, deposit, withdraw, activity, admin), trade, earn (rent, lend, positions), infer, loops (+ `/v1`) |
| `src/jobs.ts` | Every minute: rentals ending, loan defaults |

All money is in integer micro-USD; prices are per 1M tokens.
