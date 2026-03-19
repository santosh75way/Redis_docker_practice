import { Request, Response } from 'express';
import * as settingsService from './settings.service.js';

export const setSetting = async (req: Request, res: Response): Promise<void> => {
    const { key, value, ttl } = req.body;
    const result = await settingsService.setSetting(key, value, ttl);
    res.status(200).json({
        message: 'Setting saved successfully',
        data: result
    });
};

export const getSetting = async (req: Request, res: Response): Promise<void> => {
    const key = req.params.key as string;
    const value = await settingsService.getSetting(key);
    
    if (value === null) {
        res.status(404).json({ message: 'Setting not found' });
        return;
    }
    
    res.status(200).json({
        message: 'Setting found',
        data: { key, value }
    });
};

export const deleteSetting = async (req: Request, res: Response): Promise<void> => {
    const key = req.params.key as string;
    await settingsService.deleteSetting(key);
    res.status(200).json({ message: 'Setting deleted successfully' });
};
