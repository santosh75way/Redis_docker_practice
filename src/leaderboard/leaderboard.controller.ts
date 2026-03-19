import { Request, Response } from 'express';
import * as leaderboardService from './leaderboard.service.js';

export const updateScore = async (req: Request, res: Response): Promise<void> => {
    const boardId = req.params.boardId as string;
    const userId = req.params.userId as string;
    const { score } = req.body;
    
    await leaderboardService.updateScore(boardId, userId, score);
    
    res.status(200).json({
        message: 'Score updated successfully'
    });
};

export const getTopPlayers = async (req: Request, res: Response): Promise<void> => {
    const boardId = req.params.boardId as string;
    const limit = parseInt(req.query.limit as string) || 10;
    
    const topPlayers = await leaderboardService.getTopPlayers(boardId, limit);
    
    res.status(200).json({
        message: 'Top players retrieved',
        data: topPlayers
    });
};

export const getPlayerRank = async (req: Request, res: Response): Promise<void> => {
    const boardId = req.params.boardId as string;
    const userId = req.params.userId as string;
    
    const rank = await leaderboardService.getPlayerRank(boardId, userId);
    
    if (rank === null) {
        res.status(404).json({ message: 'Player not found on the leaderboard' });
        return;
    }
    
    res.status(200).json({
        message: 'Player rank retrieved',
        data: { rank }
    });
};
