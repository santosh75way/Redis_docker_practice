import redis from '../config/redis.js';

export const addLocation = async (category: string, name: string, longitude: number, latitude: number): Promise<boolean> => {
    await redis.geoadd(`locations:${category}`, longitude, latitude, name);
    return true;
};

export const searchNearby = async (category: string, longitude: number, latitude: number, radius: number, unit: any): Promise<{name: string, distance: number}[]> => {
    // ioredis geosearch syntax for nearby points
    const results = await redis.geosearch(
        `locations:${category}`, 
        'FROMLONLAT', longitude, latitude, 
        'BYRADIUS', radius, unit, 
        'WITHDIST', 'ASC'
    ) as any[];
    
    return results.map((res: any) => ({
        name: res[0],
        distance: parseFloat(res[1])
    }));
};
