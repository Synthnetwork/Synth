// Prints fresh secrets for .env. Run once per environment: npm run keys
import { randomBytes } from 'node:crypto';
import { english, generateMnemonic } from 'viem/accounts';

const kp = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
const jwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
console.log(`SEAL_PRIVATE_KEY='${JSON.stringify(jwk)}'`);
console.log(`LOOP_MNEMONIC="${generateMnemonic(english)}"`);
console.log(`ADMIN_TOKEN=${randomBytes(32).toString('hex')}`);
console.log(`JWT_SECRET=${randomBytes(32).toString('hex')}`);
console.error('\nKeep these offline and backed up. Losing SEAL_PRIVATE_KEY breaks open chats; losing LOOP_MNEMONIC loses the USDC sitting at Loop addresses.');
