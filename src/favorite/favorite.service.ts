import redis from '../config/redis.js';

export const addFavorite = async (userId: string, itemId: string): Promise<boolean> => {
    const key = `favorites:${userId}`;
    const added = await redis.sadd(key, itemId);
    return added === 1;
};

export const removeFavorite = async (userId: string, itemId: string): Promise<boolean> => {
    const key = `favorites:${userId}`;
    const removed = await redis.srem(key, itemId);
    return removed === 1;
};

export const getFavorites = async (userId: string): Promise<string[]> => {
    const key = `favorites:${userId}`;
    return await redis.smembers(key);
};

export const hasFavorite = async (userId: string, itemId: string): Promise<boolean> => {
    const key = `favorites:${userId}`;
    const exists = await redis.sismember(key, itemId);
    return exists === 1;
};
