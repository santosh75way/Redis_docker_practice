import { Request, Response } from 'express';
import * as profileService from './profile.service.js';

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const profileData = req.body;
    
    const updatedProfile = await profileService.setProfile(userId, profileData);
    
    res.status(200).json({
        message: 'Profile updated successfully',
        data: updatedProfile
    });
};

export const getProfile = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    const profile = await profileService.getProfile(userId);
    
    if (!profile) {
        res.status(404).json({ message: 'Profile not found' });
        return;
    }
    
    res.status(200).json({
        message: 'Profile retrieved',
        data: profile
    });
};

export const deleteProfile = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId as string;
    await profileService.deleteProfile(userId);
    res.status(200).json({ message: 'Profile deleted successfully' });
};
