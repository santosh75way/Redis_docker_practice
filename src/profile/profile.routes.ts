import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import * as profileController from './profile.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { updateProfileSchema, userIdParamSchema } from './profile.dto.js';

const router = express.Router();

router.put('/:userId', validateRequest(updateProfileSchema), catchAsync(profileController.updateProfile));
router.get('/:userId', validateRequest(userIdParamSchema), catchAsync(profileController.getProfile));
router.delete('/:userId', validateRequest(userIdParamSchema), catchAsync(profileController.deleteProfile));

export default router;