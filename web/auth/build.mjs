// Bundles the Privy sign-in module into web/app/privy/.
import { build } from 'esbuild';

// Privy pulls in optional extras (Stripe on-ramp, Solana, ...) that Synth doesn't use; stub whatever isn't installed.
const optionalStub = {
  name: 'optional-stub',
  setup(b) {
    b.onResolve({ filter: /^[@a-z]/ }, async (args) => {
      if (args.pluginData === 'stub-check') return;
      const r = await b.resolve(args.path, { resolveDir: args.resolveDir, kind: args.kind, pluginData: 'stub-check' });
      return r.errors.length ? { path: args.path, namespace: 'stub' } : undefined;
    });
    b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'export default {}; export const loadStripe = () => null;', loader: 'js' }));
  },
};

await build({
  entryPoints: ['web/auth/privy.jsx'],
  bundle: true, format: 'esm', minify: true, target: 'es2022', jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"', global: 'globalThis' },
  outdir: 'web/app/privy', splitting: true, chunkNames: 'c-[hash]',
  plugins: [optionalStub],
  logLevel: 'warning',
});
