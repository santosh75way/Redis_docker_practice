import redis from '../config/redis.js';

export const setSetting = async (key: string, value: string, ttl?: number): Promise<{key: string, value: string}> => {
    const fullKey = `settings:${key}`;
    if (ttl) {
        await redis.set(fullKey, value, 'EX', ttl);
    } else {
        await redis.set(fullKey, value);
    }
    return { key, value };
};

export const getSetting = async (key: string): Promise<string | null> => {
    const value = await redis.get(`settings:${key}`);
    return value;
};

export const deleteSetting = async (key: string): Promise<boolean> => {
    await redis.del(`settings:${key}`);
    return true;
};
