-- All money is integer micro-USD (1 USD = 1_000_000). Prices are micro-USD per 1M tokens. Times are epoch ms.
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, privy_did TEXT UNIQUE, email TEXT, handle TEXT,
  faucet_at BIGINT NOT NULL DEFAULT 0, created_at BIGINT NOT NULL);

CREATE TABLE IF NOT EXISTS models (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, maker TEXT NOT NULL, logo TEXT NOT NULL, color TEXT NOT NULL,
  list BIGINT NOT NULL, upstream_model TEXT NOT NULL, sort INT NOT NULL DEFAULT 0);

-- owner = user id, 'loop:<id>', 'vault' (issues/redeems, may go negative) or 'fee'
CREATE TABLE IF NOT EXISTS balances (
  owner TEXT NOT NULL, asset TEXT NOT NULL,
  available BIGINT NOT NULL DEFAULT 0, locked BIGINT NOT NULL DEFAULT 0,
  PRIMARY KEY (owner, asset));

CREATE TABLE IF NOT EXISTS ledger (
  id BIGSERIAL PRIMARY KEY, owner TEXT NOT NULL, asset TEXT NOT NULL,
  d_available BIGINT NOT NULL, d_locked BIGINT NOT NULL, kind TEXT NOT NULL, detail TEXT NOT NULL DEFAULT '', at BIGINT NOT NULL);
CREATE INDEX IF NOT EXISTS ledger_owner ON ledger (owner, id DESC);

-- locked = what this order still holds: USD for buys, credits for sells
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL, model TEXT NOT NULL, side TEXT NOT NULL,
  price BIGINT NOT NULL, qty BIGINT NOT NULL, filled BIGINT NOT NULL DEFAULT 0, locked BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL, created_at BIGINT NOT NULL);
CREATE INDEX IF NOT EXISTS orders_book ON orders (model, side, status, price);

-- venue: book (between users), issue (vault sold at list), redeem (vault bought at floor)
CREATE TABLE IF NOT EXISTS trades (
  id BIGSERIAL PRIMARY KEY, model TEXT NOT NULL, price BIGINT NOT NULL, qty BIGINT NOT NULL, venue TEXT NOT NULL, at BIGINT NOT NULL);
CREATE INDEX IF NOT EXISTS trades_model ON trades (model, at);

CREATE TABLE IF NOT EXISTS rental_offers (
  id TEXT PRIMARY KEY, lender TEXT NOT NULL, model TEXT NOT NULL, qty_available BIGINT NOT NULL,
  duration_sec BIGINT NOT NULL, price BIGINT NOT NULL, status TEXT NOT NULL, created_at BIGINT NOT NULL);

CREATE TABLE IF NOT EXISTS rentals (
  id TEXT PRIMARY KEY, offer_id TEXT NOT NULL, renter TEXT NOT NULL, lender TEXT NOT NULL, model TEXT NOT NULL,
  qty BIGINT NOT NULL, used BIGINT NOT NULL DEFAULT 0, paid BIGINT NOT NULL, earned BIGINT NOT NULL, ends_at BIGINT NOT NULL,
  status TEXT NOT NULL, created_at BIGINT NOT NULL);

CREATE TABLE IF NOT EXISTS loan_offers (
  id TEXT PRIMARY KEY, lender TEXT NOT NULL, model TEXT NOT NULL, qty_available BIGINT NOT NULL,
  apr_bps INT NOT NULL, term_sec BIGINT NOT NULL, status TEXT NOT NULL, created_at BIGINT NOT NULL);

CREATE TABLE IF NOT EXISTS loans (
  id TEXT PRIMARY KEY, offer_id TEXT NOT NULL, borrower TEXT NOT NULL, lender TEXT NOT NULL, model TEXT NOT NULL,
  qty BIGINT NOT NULL, collateral BIGINT NOT NULL, apr_bps INT NOT NULL, started_at BIGINT NOT NULL,
  due_at BIGINT NOT NULL, repaid BIGINT, status TEXT NOT NULL);

CREATE TABLE IF NOT EXISTS positions (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL, model TEXT NOT NULL, side TEXT NOT NULL, size BIGINT NOT NULL,
  entry_price BIGINT NOT NULL, exit_price BIGINT, collateral BIGINT NOT NULL, max_gain BIGINT NOT NULL,
  pnl BIGINT, status TEXT NOT NULL, created_at BIGINT NOT NULL, closed_at BIGINT);

CREATE TABLE IF NOT EXISTS loops (
  id TEXT PRIMARY KEY, idx SERIAL, user_id TEXT NOT NULL, name TEXT NOT NULL, model TEXT NOT NULL,
  status TEXT NOT NULL, daily_limit BIGINT NOT NULL, spent_today BIGINT NOT NULL DEFAULT 0, calls_today INT NOT NULL DEFAULT 0,
  spent_day TEXT NOT NULL DEFAULT '', fees_received BIGINT NOT NULL DEFAULT 0, address TEXT,
  key_hash TEXT NOT NULL UNIQUE, key_prefix TEXT NOT NULL, created_at BIGINT NOT NULL);
CREATE INDEX IF NOT EXISTS loops_address ON loops (address);

-- USDC that arrived on-chain at a Loop's fee address (one row per log, so nothing is credited twice)
CREATE TABLE IF NOT EXISTS loop_deposits (
  tx_hash TEXT NOT NULL, log_index INT NOT NULL, loop_id TEXT NOT NULL, amount BIGINT NOT NULL, block BIGINT NOT NULL, at BIGINT NOT NULL,
  PRIMARY KEY (tx_hash, log_index));
CREATE TABLE IF NOT EXISTS cursors (name TEXT PRIMARY KEY, value BIGINT NOT NULL);

-- what the user sees in Wallet > Activity: one row per action
CREATE TABLE IF NOT EXISTS activity (
  id BIGSERIAL PRIMARY KEY, user_id TEXT NOT NULL, kind TEXT NOT NULL, title TEXT NOT NULL, at BIGINT NOT NULL);
CREATE INDEX IF NOT EXISTS activity_user ON activity (user_id, id DESC);

CREATE TABLE IF NOT EXISTS wallets (address TEXT PRIMARY KEY, user_id TEXT NOT NULL, created_at BIGINT NOT NULL);
CREATE TABLE IF NOT EXISTS nonces (nonce TEXT PRIMARY KEY, user_id TEXT NOT NULL, message TEXT NOT NULL, expires_at BIGINT NOT NULL);
CREATE TABLE IF NOT EXISTS deposits (tx_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, amount BIGINT NOT NULL, at BIGINT NOT NULL);
CREATE TABLE IF NOT EXISTS withdrawals (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL, address TEXT NOT NULL, amount BIGINT NOT NULL,
  status TEXT NOT NULL, tx_hash TEXT, created_at BIGINT NOT NULL);

-- list = USD per 1M credits, one credit per prompt or reply token. It must cover the provider's reply price plus
-- OpenRouter's credit fee (~5.5%), since a message can be all reply. DeepSeek: reply $1.029/M -> list $1.20;
-- Llama: reply $0.79/M -> list $0.92.
-- Claude Opus 5.6: reply $20/M, but a declined request is re-run on a fallback model (Opus 4.8/5, reply $25/M),
-- and thinking tokens bill as reply tokens -> list $28.
-- Re-applied on every start, so changing a price here and restarting is how prices change.
ALTER TABLE models ADD COLUMN IF NOT EXISTS provider TEXT NOT NULL DEFAULT 'openrouter';
INSERT INTO models (id, name, maker, logo, color, list, upstream_model, sort, provider) VALUES
  ('deepseek-v3',   'DeepSeek V3',   'DeepSeek', 'deepseek', '#4D6BFE', 1200000, 'deepseek/deepseek-v3.2', 1, 'openrouter'),
  ('llama-3.3-70b', 'Llama 3.3 70B', 'Meta',     'meta',     '#0467DF', 920000, 'meta-llama/llama-3.3-70b-instruct', 2, 'openrouter'),
  ('qwen-2.5-72b',  'Qwen 2.5 72B',  'Qwen',     'qwen',     '#6950EF', 900000, 'qwen/qwen-2.5-72b-instruct',        3, 'openrouter'),
  ('claude-opus-5.6', 'Claude Opus 5.6', 'Anthropic', 'anthropic', '#D97757', 28000000, 'claude-opus-5-6',     4, 'anthropic')
ON CONFLICT (id) DO UPDATE SET list = EXCLUDED.list, upstream_model = EXCLUDED.upstream_model, provider = EXCLUDED.provider;

-- The NEAR AI (TEE) model was retired. Drop its row; if anything still references it, keep the row but stop serving it.
DO $$ BEGIN DELETE FROM models WHERE provider = 'nearai'; EXCEPTION WHEN foreign_key_violation THEN UPDATE models SET provider = 'retired' WHERE provider = 'nearai'; END $$;
