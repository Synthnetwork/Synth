// An empty VAR= in .env means unset, so the defaults below apply (Number('') would be 0).
const e = Object.fromEntries(Object.entries(process.env).filter(([, v]) => v !== '')) as NodeJS.ProcessEnv;

// Chain presets. NETWORK picks one; any field can still be overridden by its own variable.
const NETWORKS = {
  base: { id: 8453, name: 'Base', rpc: 'https://mainnet.base.org', usdc: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' },
  'base-sepolia': { id: 84532, name: 'Base Sepolia', rpc: 'https://sepolia.base.org', usdc: '0x036CbD53842c5426634e7929541eC2318f3dCF7e' },
} as const;
const network = NETWORKS[(e.NETWORK ?? 'base-sepolia') as keyof typeof NETWORKS];
if (!network) throw new Error(`NETWORK must be one of: ${Object.keys(NETWORKS).join(', ')}`);

const mainnet = (e.APP_ENV ?? 'testnet') === 'mainnet';

export const env = {
  APP_NAME: e.APP_NAME ?? 'Synth',
  APP_ENV: e.APP_ENV ?? 'testnet', // the frontend shows "test balances" unless this is "mainnet"
  MAINNET: mainnet,
  PORT: Number(e.PORT ?? 8787),
  APP_ORIGIN: e.APP_ORIGIN ?? '*',
  STATIC_DIR: e.STATIC_DIR ?? '', // a built frontend to serve on the same origin; empty = API only
  AUTH_MODE: (e.AUTH_MODE ?? 'dev') as 'dev' | 'privy',
  PRIVY_APP_ID: e.PRIVY_APP_ID ?? '',
  PRIVY_VERIFICATION_KEY: (e.PRIVY_VERIFICATION_KEY ?? '').replace(/\\n/g, '\n'), // PEM from the Privy dashboard; empty = fetch JWKS
  JWT_SECRET: e.JWT_SECRET ?? 'dev-secret-change-me',
  DATABASE_URL: e.DATABASE_URL ?? '', // empty = embedded PGlite in PGLITE_DIR
  PGLITE_DIR: e.PGLITE_DIR ?? './data/pg',
  CHAIN_ID: Number(e.CHAIN_ID ?? network.id),
  CHAIN_NAME: e.CHAIN_NAME ?? network.name,
  RPC_URL: e.RPC_URL ?? network.rpc,
  USDC: (e.USDC_ADDRESS ?? network.usdc).toLowerCase(),
  TREASURY: e.TREASURY_ADDRESS ? e.TREASURY_ADDRESS.toLowerCase() : null,
  CONFIRMATIONS: Number(e.CONFIRMATIONS ?? (mainnet ? 3 : 1)),
  FAUCET: !mainnet && e.FAUCET !== 'false', // never on mainnet
  FAUCET_USD: Number(e.FAUCET_USD ?? 50),
  REDEEM_RATIO: Number(e.REDEEM_RATIO ?? 0.8),
  MAX_TOKENS: Number(e.MAX_TOKENS_PER_REQUEST ?? 1024),
  MARK_MIN_VOLUME: Number(e.MARK_MIN_VOLUME ?? 1_000_000), // book tokens traded in the last hour before trades set the mark
  POSITION_CAP_USD: Number(e.POSITION_CAP_USD ?? 1000), // most the vault can owe on open positions, per model
  SEAL_PRIVATE_KEY: e.SEAL_PRIVATE_KEY ?? '', // JWK JSON; empty = generate and keep in SEAL_KEY_FILE
  SEAL_KEY_FILE: e.SEAL_KEY_FILE ?? './data/seal-key.json',
  SEAL_INFO: e.SEAL_INFO ?? 'synth-seal-v1',
  LOOP_MNEMONIC: e.LOOP_MNEMONIC ?? '', // the "deposit key": turns on Loop fee addresses (loopOnchain)
  OPENROUTER_API_KEY: e.OPENROUTER_API_KEY ?? '',
  ANTHROPIC_API_KEY: e.ANTHROPIC_API_KEY ?? '',
  OPENROUTER_URL: e.OPENROUTER_URL ?? 'https://openrouter.ai/api/v1/chat/completions',
  FEE_BPS: Number(e.FEE_BPS ?? 100),
  ADMIN_TOKEN: e.ADMIN_TOKEN ?? '',
};

/** Refuse to start a mainnet server that is missing something that would lose or leak real money. */
export function checkEnv() {
  if (!/^0x[0-9a-f]{40}$/.test(env.USDC)) throw new Error(`USDC_ADDRESS is not a 20-byte address: ${env.USDC}`);
  if (!env.MAINNET) return;
  const bad: string[] = [];
  if (env.AUTH_MODE !== 'privy' || !env.PRIVY_APP_ID) bad.push('AUTH_MODE=privy and PRIVY_APP_ID');
  if (!env.DATABASE_URL) bad.push('DATABASE_URL (Postgres; the embedded database is for development)');
  if (!env.TREASURY || !/^0x[0-9a-f]{40}$/.test(env.TREASURY)) bad.push('TREASURY_ADDRESS');
  if (!env.SEAL_PRIVATE_KEY) bad.push('SEAL_PRIVATE_KEY (generate with: npm run keys)');
  if (!env.OPENROUTER_API_KEY) bad.push('OPENROUTER_API_KEY');
  if (!env.ANTHROPIC_API_KEY) bad.push('ANTHROPIC_API_KEY');
  if (env.ADMIN_TOKEN.length < 32) bad.push('ADMIN_TOKEN (32+ characters)');
  if (env.APP_ORIGIN === '*') bad.push('APP_ORIGIN (your frontend origin, not *)');
  if (env.CHAIN_ID !== 8453 && e.ALLOW_TESTNET_CHAIN !== 'true') bad.push('NETWORK=base');
  if (bad.length) throw new Error(`APP_ENV=mainnet needs:\n  - ${bad.join('\n  - ')}`);
}
