import { Request, Response } from 'express';
import * as analyticsService from './analytics.service.js';

export const trackActivity = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    await analyticsService.trackDailyActiveUser(userId);
    res.status(200).json({ message: 'User activity tracked' });
};

export const getDau = async (req: Request, res: Response): Promise<void> => {
    const date = req.query.date as string || new Date().toISOString().split('T')[0];
    const count = await analyticsService.getDailyActiveUsersCount(date);
    res.status(200).json({ data: { date, count }});
};

export const trackPageView = async (req: Request, res: Response): Promise<void> => {
    const { page, userId } = req.body;
    await analyticsService.trackUniquePageView(page, userId);
    res.status(200).json({ message: 'Page view tracked' });
};

export const getPageViews = async (req: Request, res: Response): Promise<void> => {
    const page = req.query.page as string;
    const count = await analyticsService.getUniquePageViews(page);
    res.status(200).json({ data: { page, uniqueViews: count }});
};

export const setPermission = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const { permissionBit, value } = req.body;
    await analyticsService.setUserPermissionBit(userId, permissionBit, value);
    res.status(200).json({ message: 'Permission updated' });
};

export const getPermissions = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const permissions = await analyticsService.getUserPermissions(userId);
    res.status(200).json({ data: { permissions }});
};

export const trackApiHit = async (req: Request, res: Response): Promise<void> => {
    const { endpoint, responseTime } = req.body;
    const tracked = await analyticsService.trackApiHit(endpoint, responseTime);
    res.status(200).json({ message: 'API hit tracked', tracked });
};
