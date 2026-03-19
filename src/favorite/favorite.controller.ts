import { Request, Response } from 'express';
import * as favoriteService from './favorite.service.js';

export const addFavorite = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const { itemId } = req.body;
    
    const added = await favoriteService.addFavorite(userId, itemId);
    if (!added) {
        res.status(409).json({ message: 'Item is already in favorites' });
        return;
    }
    
    res.status(201).json({ message: 'Added to favorites' });
};

export const removeFavorite = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const itemId = req.params.itemId as string;
    
    const removed = await favoriteService.removeFavorite(userId, itemId);
    if (!removed) {
        res.status(404).json({ message: 'Item not found in favorites' });
        return;
    }
    
    res.status(200).json({ message: 'Removed from favorites' });
};

export const getFavorites = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const favorites = await favoriteService.getFavorites(userId);
    
    res.status(200).json({
        message: 'Favorites retrieved',
        data: favorites
    });
};

export const hasFavorite = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const itemId = req.params.itemId as string;
    
    const isFavorite = await favoriteService.hasFavorite(userId, itemId);
    
    res.status(200).json({
        message: 'Favorite status checked',
        data: { isFavorite }
    });
};
