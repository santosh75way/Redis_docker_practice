import { Request, Response } from 'express';
import { createUser, getUserById, getAllUsers, updateUser, deleteUser } from './user.service.js';

const userController = {
    async createUser(req: Request, res: Response): Promise<void> {
        const { name, email } = req.body;
        const user = await createUser(name, email);
        res.status(201).json({
            message: 'User created successfully',
            data: user,
        });
    },
    async getUserById(req: Request, res: Response): Promise<void> {
        const id = req.params.id as string;
        const result = await getUserById(id);
        if (result.data) {
            res.status(200).json({
                message: 'User found',
                source: result.source,
                data: result.data,
            });
        } else {
            res.status(404).json({
                message: 'User not found',
            });
        }
    },
    async getAllUsers(req: Request, res: Response): Promise<void> {
        const result = await getAllUsers();
        res.status(200).json({
            message: 'Users found',
            source: result.source,
            data: result.data,
        });
    },
    async updateUser(req: Request, res: Response): Promise<void> {
        const id = req.params.id as string;
        const { name, email } = req.body;
        const user = await updateUser(id, { name, email });
        if (user) {
            res.status(200).json({
                message: 'User updated successfully',
                data: user,
            });
        } else {
            res.status(404).json({
                message: 'User not found',
            });
        }
    },
    async deleteUser(req: Request, res: Response): Promise<void> {
        const id = req.params.id as string;
        const user = await deleteUser(id);
        if (user) {
            res.status(200).json({
                message: 'User deleted successfully',
                data: user,
            });
        } else {
            res.status(404).json({
                message: 'User not found',
            });
        }
    },
};

export default userController;