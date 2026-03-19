import redis from '../config/redis.js';

// RedisJSON
export const saveJson = async (key: string, path: string, data: any): Promise<boolean> => {
    try {
        await redis.call('JSON.SET', `json:${key}`, path, JSON.stringify(data));
        return true;
    } catch {
        return false;
    }
};

export const getJson = async (key: string, path: string): Promise<any> => {
    try {
        const result = await redis.call('JSON.GET', `json:${key}`, path);
        if (typeof result === 'string') return JSON.parse(result);
        return result;
    } catch {
        return null;
    }
};

// Bloom Filters
export const setupBloomFilter = async (): Promise<void> => {
    try {
        await redis.call('BF.RESERVE', 'usernames_bf', '0.01', '100000');
    } catch (err: any) {
        if (!err.message?.includes('item exists')) {
            console.error('Bloom Filter Setup Error:', err);
        }
    }
};

export const reserveUsername = async (username: string): Promise<boolean> => {
    try {
        const added = await redis.call('BF.ADD', 'usernames_bf', username);
        return added === 1;
    } catch {
        return false;
    }
};

export const checkUsernameAvailability = async (username: string): Promise<boolean> => {
    try {
        const exists = await redis.call('BF.EXISTS', 'usernames_bf', username);
        return exists === 0; // True means it definitely does NOT exist (it is available)
    } catch {
        return false; 
    }
};
