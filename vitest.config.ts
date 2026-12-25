import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    testTimeout: 30_000,
    hookTimeout: 60_000, // PGlite start can take >10s on a busy machine
    env: {
      PGLITE_DIR: 'memory://', SEAL_KEY_FILE: '', LOOP_MNEMONIC: 'test test test test test test test test test test test junk', AUTH_MODE: 'dev',
      OPENROUTER_API_KEY: '', ADMIN_TOKEN: 'test-admin', FEE_BPS: '100', TREASURY_ADDRESS: '',
    },
  },
});
