import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import userController from './user.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { createUserSchema, updateUserSchema, userIdParamSchema } from './user.dto.js';

const router = express.Router();

router.get('/', catchAsync(userController.getAllUsers));
router.post('/', validateRequest(createUserSchema), catchAsync(userController.createUser));
router.get('/:id', validateRequest(userIdParamSchema), catchAsync(userController.getUserById));
router.put('/:id', validateRequest(updateUserSchema), catchAsync(userController.updateUser));
router.delete('/:id', validateRequest(userIdParamSchema), catchAsync(userController.deleteUser));

export default router;