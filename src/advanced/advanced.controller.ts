import { Request, Response } from 'express';
import * as advancedService from './advanced.service.js';

export const saveJson = async (req: Request, res: Response): Promise<void> => {
    const { key, path, data } = req.body;
    const success = await advancedService.saveJson(key, path, data);
    
    if (!success) {
        res.status(500).json({ message: 'Failed to save JSON' });
        return;
    }
    
    res.status(200).json({ message: 'JSON configuration saved successfully' });
};

export const getJson = async (req: Request, res: Response): Promise<void> => {
    const key = req.params.key as string;
    const path = req.query.path as string;
    
    const result = await advancedService.getJson(key, path);
    if (!result) {
        res.status(404).json({ message: 'JSON not found at path' });
        return;
    }
    
    res.status(200).json({
        message: 'JSON retrieved',
        data: result
    });
};

export const checkUsernameAvailability = async (req: Request, res: Response): Promise<void> => {
    const username = req.params.username as string;
    const isAvailable = await advancedService.checkUsernameAvailability(username);
    
    res.status(200).json({
        message: 'Username check complete',
        data: { username, isAvailable }
    });
};

export const reserveUsername = async (req: Request, res: Response): Promise<void> => {
    const { username } = req.body;
    const reserved = await advancedService.reserveUsername(username);
    
    if (!reserved) {
        res.status(409).json({ message: 'Username is already taken or reserve failed' });
        return;
    }
    
    res.status(201).json({ message: 'Username reserved successfully' });
};
