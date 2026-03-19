import redis from '../config/redis.js';

export const updateScore = async (boardId: string, userId: string, score: number): Promise<boolean> => {
    await redis.zadd(`leaderboard:${boardId}`, score, userId);
    return true;
};

export const getTopPlayers = async (boardId: string, limit: number = 10): Promise<{userId: string, score: number}[]> => {
    const rawList = await redis.zrevrange(`leaderboard:${boardId}`, 0, limit - 1, 'WITHSCORES');
    const results: {userId: string, score: number}[] = [];
    
    for (let i = 0; i < rawList.length; i += 2) {
        results.push({
            userId: rawList[i],
            score: parseInt(rawList[i+1], 10)
        });
    }
    return results;
};

export const getPlayerRank = async (boardId: string, userId: string): Promise<number | null> => {
    const rank = await redis.zrevrank(`leaderboard:${boardId}`, userId);
    if (rank === null) return null;
    return rank + 1; // 0-indexed to 1-indexed
};
