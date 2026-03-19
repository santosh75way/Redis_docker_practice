import { Request, Response } from 'express';
import * as locationService from './location.service.js';

export const addLocation = async (req: Request, res: Response): Promise<void> => {
    const category = req.params.category as string;
    const { name, longitude, latitude } = req.body;
    
    await locationService.addLocation(category, name, longitude, latitude);
    res.status(201).json({ message: 'Location added successfully' });
};

export const searchNearby = async (req: Request, res: Response): Promise<void> => {
    const category = req.params.category as string;
    const { longitude, latitude, radius, unit } = req.query as unknown as {
        longitude: number;
        latitude: number;
        radius: number;
        unit: string;
    };
    
    const results = await locationService.searchNearby(category, longitude, latitude, radius, unit);
    
    res.status(200).json({
        message: 'Nearby locations found',
        data: results
    });
};
