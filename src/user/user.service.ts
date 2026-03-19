import User from './user.model.js';
import cacheService from '../shared/utils/cache.service.js';
import { IUser, IUserDocument, CacheResponse } from '../types/index.js';

export const createUser = async (name: string, email: string): Promise<IUserDocument> => {
    try {
        const user = await User.create({ name, email });
        await cacheService.deleteCache('users:all');
        await cacheService.setCache(`user:${user._id}`, user);
        return user;
    } catch (error) {
        console.error('Create User Error:', error);
        throw error;
    }
};

export const getUserById = async (id: string): Promise<CacheResponse<IUserDocument | null>> => {
    const cacheKey = `user:${id}`;
    const cachedUser = await cacheService.getCache<IUserDocument>(cacheKey);
    if (cachedUser) {
        return {
            source: "cache",
            data: cachedUser,
        };
    }
    
    try {
        const user = await User.findById(id);
        if (user) {
            await cacheService.setCache(cacheKey, user);
        }
        return {
            source: "database",
            data: user,
        };
    } catch (error) {
        console.error('Get User By ID Error:', error);
        throw error;
    }
};

export const getAllUsers = async (): Promise<CacheResponse<IUserDocument[]>> => {
    const cacheKey = 'users:all';
    const cachedUsers = await cacheService.getCache<IUserDocument[]>(cacheKey);
    if (cachedUsers) {
        return {
            source: "cache",
            data: cachedUsers,
        };
    }

    try {
        const users = await User.find();
        await cacheService.setCache(cacheKey, users);
        return {
            source: "database",
            data: users,
        };
    } catch (error) {
        console.error('Get All Users Error:', error);
        throw error;
    }
};

export const updateUser = async (id: string, userData: Partial<IUser>): Promise<IUserDocument | null> => {
    try {
        const user = await User.findByIdAndUpdate(id, userData, { new: true });
        if (user) {
            await cacheService.deleteCache(`user:${id}`);
            await cacheService.deleteCache('users:all');
            await cacheService.setCache(`user:${id}`, user);
        }
        return user;
    } catch (error) {
        console.error('Update User Error:', error);
        throw error;
    }
};

export const deleteUser = async (id: string): Promise<IUserDocument | null> => {
    try {
        const user = await User.findByIdAndDelete(id);
        if (user) {
            await cacheService.deleteCache(`user:${id}`);
            await cacheService.deleteCache('users:all');
        }
        return user;
    } catch (error) {
        console.error('Delete User Error:', error);
        throw error;
    }
};
