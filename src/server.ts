import { serve } from '@hono/node-server';
import { createApp } from './app.js';
import { env } from './env.js';
import { scanLoopDeposits } from './chain.js';
import { runJobs } from './jobs.js';

const app = await createApp();
serve({ fetch: app.fetch, port: env.PORT }, (i) => console.log(`API on http://localhost:${i.port} (auth: ${env.AUTH_MODE}, db: ${env.DATABASE_URL ? 'postgres' : 'pglite'})`));
setInterval(() => runJobs().catch((e) => console.error('jobs', e)), 60_000);
setInterval(() => scanLoopDeposits().catch((e) => console.error('loop deposits', e.shortMessage ?? e)), 30_000);
