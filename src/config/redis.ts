import { Redis } from 'ioredis';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') });

console.log('--- REDIS CONFIG DEBUG ---');
console.log('REDIS_HOST:', process.env.REDIS_HOST);
console.log('REDIS_PORT:', process.env.REDIS_PORT);
console.log('REDIS_PASSWORD:', process.env.REDIS_PASSWORD ? '******' : 'MISSING');
console.log('REDIS_PREFIX:', process.env.REDIS_PREFIX);
console.log('---------------------------');

const redis = new Redis({
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    password: process.env.REDIS_PASSWORD,
    keyPrefix: process.env.REDIS_PREFIX || 'v1:',
    lazyConnect: true,
    connectTimeout: Number(process.env.REDIS_CONNECTION_TIMEOUT) || 5000,
    retryStrategy: (times: number) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
    },
    maxRetriesPerRequest: null,
});

redis.on('connect', () => {
    console.log('Connected to Redis');
});

redis.on('error', (err: any) => {
    console.error('--- REDIS ERROR ---');
    console.error('Message:', err?.message);
    console.error('Code:', err?.code);
    console.error('-------------------');
});

redis.on('reconnecting', () => {
    console.log('Reconnecting to Redis');
});

redis.on('end', () => {
    console.log('Redis connection closed');
});

redis.on('ready', () => {
    console.log('Redis connection established');
});

export default redis;
