import redis from '../config/redis.js';

// Bitmaps: Daily Active Users
export const trackDailyActiveUser = async (userId: string): Promise<boolean> => {
    const today = new Date().toISOString().split('T')[0];
    const key = `dau:${today}`;
    // Use an integer representation of userId if possible, assuming userIds might be hashes in reality
    // For string user IDs, we'd normally map them to integer IDs using a hash or SQL. 
    // Here we will mock it by converting string to integer hash for bitmap index.
    const numericId = Math.abs(hashCode(userId)) % 1000000;
    
    await redis.setbit(key, numericId, 1);
    return true;
};

export const getDailyActiveUsersCount = async (dateStr: string): Promise<number> => {
    return await redis.bitcount(`dau:${dateStr}`);
};

// Bitfields: User Permissions
export const setUserPermissionBit = async (userId: string, permissionBit: number, value: number): Promise<boolean> => {
    // value must be 0 or 1. permissionBit ideally 0-31
    await redis.bitfield(`permissions:${userId}`, 'SET', 'u1', `#${permissionBit}`, value);
    return true;
};

export const getUserPermissions = async (userId: string, bitCount: number = 8): Promise<number[]> => {
    const key = `permissions:${userId}`;
    const result = [];
    for (let i = 0; i < bitCount; i++) {
        const val = await redis.bitfield(key, 'GET', 'u1', `#${i}`) as number[];
        result.push(val && val.length > 0 ? val[0] : 0);
    }
    return result;
};

// HyperLogLogs: Unique Page Views
export const trackUniquePageView = async (page: string, identifier: string): Promise<boolean> => {
    const key = `pageviews:${page}`;
    await redis.pfadd(key, identifier);
    return true;
};

export const getUniquePageViews = async (page: string): Promise<number> => {
    return await redis.pfcount(`pageviews:${page}`);
};

// Time Series: API requests
export const trackApiHit = async (endpoint: string, responseTime: number): Promise<boolean> => {
    const key = `metrics:api:${endpoint}`;
    try {
        await redis.call('TS.ADD', key, '*', Buffer.from(responseTime.toString()));
        return true;
    } catch (err) {
        // If Redis doesn't have the TimeSeries module, silently fail or mock
        return false;
    }
};

export const getApiMetrics = async (endpoint: string, fromTimestamp: number, toTimestamp: number): Promise<any[]> => {
    const key = `metrics:api:${endpoint}`;
    try {
        const results = await redis.call('TS.RANGE', key, fromTimestamp, toTimestamp);
        return results as any[];
    } catch (err) {
        return [];
    }
};

// Helper for strings -> ints for Bitmaps
function hashCode(str: string): number {
    let hash = 0;
    for (let i = 0, len = str.length; i < len; i++) {
        const chr = str.charCodeAt(i);
        hash = (hash << 5) - hash + chr;
        hash |= 0; 
    }
    return hash;
}
