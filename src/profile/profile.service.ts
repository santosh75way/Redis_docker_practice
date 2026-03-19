import redis from '../config/redis.js';

export const setProfile = async (userId: string, profileData: Partial<{theme: string, language: string, notifications: boolean}>) => {
    const hashKey = `profile:${userId}`;
    const mappedData: Record<string, string> = {};
    
    if (profileData.theme) mappedData.theme = profileData.theme;
    if (profileData.language) mappedData.language = profileData.language;
    if (profileData.notifications !== undefined) mappedData.notifications = String(profileData.notifications);
    
    if (Object.keys(mappedData).length > 0) {
        await redis.hset(hashKey, mappedData);
    }
    
    return await getProfile(userId);
};

export const getProfile = async (userId: string) => {
    const hashKey = `profile:${userId}`;
    const profile = await redis.hgetall(hashKey);
    
    if (Object.keys(profile).length === 0) {
        return null;
    }
    
    return {
        ...profile,
        notifications: profile.notifications === 'true'
    };
};

export const deleteProfile = async (userId: string) => {
    await redis.del(`profile:${userId}`);
    return true;
};
