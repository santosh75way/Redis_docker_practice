import redis from '../config/redis.js';

const MAX_ACTIVITIES = 100;

export const logActivity = async (userId: string, action: string, metadata?: Record<string, any>): Promise<boolean> => {
    const key = `activities:${userId}`;
    const entry = JSON.stringify({
        action,
        metadata: metadata || {},
        timestamp: new Date().toISOString()
    });
    
    const pipeline = redis.pipeline();
    pipeline.lpush(key, entry);
    pipeline.ltrim(key, 0, MAX_ACTIVITIES - 1);
    await pipeline.exec();
    
    return true;
};

export const getRecentActivities = async (userId: string, limit: number = 20): Promise<any[]> => {
    const key = `activities:${userId}`;
    const activities = await redis.lrange(key, 0, limit - 1);
    return activities.map(act => JSON.parse(act));
};

export const clearActivities = async (userId: string): Promise<boolean> => {
    await redis.del(`activities:${userId}`);
    return true;
};
