import redis from '../../config/redis.js';

const DEFAULT_TTL = 3600; // 1 hour

const setCache = async (key: string, value: any, ttl: number = DEFAULT_TTL): Promise<boolean> => {
    try {
        console.log(`Setting Redis cache for key: ${key}`);
        await redis.set(key, JSON.stringify(value), 'EX', ttl);
        return true;
    } catch (error) {
        console.error(`Redis Set Error for key ${key}:`, error);
        return false;
    }
};

const getCache = async <T>(key: string): Promise<T | null> => {
    try {
        console.log(`Getting Redis cache for key: ${key}`);
        const data = await redis.get(key);
        if (data) {
            console.log(`Cache hit for key: ${key}`);
            return JSON.parse(data) as T;
        }
        console.log(`Cache miss for key: ${key}`);
        return null;
    } catch (error) {
        console.error(`Redis Get Error for key ${key}:`, error);
        return null;
    }
};

const deleteCache = async (key: string): Promise<boolean> => {
    try {
        console.log(`Deleting Redis cache for key: ${key}`);
        await redis.del(key);
        return true;
    } catch (error) {
        console.error(`Redis Delete Error for key ${key}:`, error);
        return false;
    }
};

const cacheService = {
    setCache,
    getCache,
    deleteCache,
};

export default cacheService;