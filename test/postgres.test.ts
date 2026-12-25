// Same suite through the real `pg` driver over the Postgres wire protocol (PGlite behind a socket server).
import { PGlite } from '@electric-sql/pglite';
import { PGLiteSocketServer } from '@electric-sql/pglite-socket';

const db = await PGlite.create();
const server = new PGLiteSocketServer({ db, port: 55432 });
await server.start();
process.env.DATABASE_URL = 'postgres://postgres:postgres@127.0.0.1:55432/postgres';
process.env.DB_POOL_MAX = '1'; // the socket server shares one session, so one connection keeps transactions apart
await import('./suite.js');
