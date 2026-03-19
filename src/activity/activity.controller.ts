import { Request, Response } from 'express';
import * as activityService from './activity.service.js';

export const logActivity = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const { action, metadata } = req.body;
    
    await activityService.logActivity(userId, action, metadata);
    
    res.status(201).json({
        message: 'Activity logged successfully'
    });
};

export const getRecentActivities = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const limit = parseInt(req.query.limit as string) || 20;
    
    const activities = await activityService.getRecentActivities(userId, limit);
    
    res.status(200).json({
        message: 'Activities retrieved',
        data: activities
    });
};

export const clearActivities = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    await activityService.clearActivities(userId);
    res.status(200).json({ message: 'Activities cleared successfully' });
};
