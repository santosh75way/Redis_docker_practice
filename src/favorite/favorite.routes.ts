import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import * as favoriteController from './favorite.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { favoriteSchema, userIdParamSchema, userItemParamSchema } from './favorite.dto.js';

const router = express.Router();

router.post('/:userId', validateRequest(favoriteSchema), catchAsync(favoriteController.addFavorite));
router.delete('/:userId/:itemId', validateRequest(userItemParamSchema), catchAsync(favoriteController.removeFavorite));
router.get('/:userId', validateRequest(userIdParamSchema), catchAsync(favoriteController.getFavorites));
router.get('/:userId/:itemId/check', validateRequest(userItemParamSchema), catchAsync(favoriteController.hasFavorite));

export default router;