import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import * as activityController from './activity.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { logActivitySchema, userIdParamSchema } from './activity.dto.js';

const router = express.Router();

router.post('/:userId', validateRequest(logActivitySchema), catchAsync(activityController.logActivity));
router.get('/:userId', validateRequest(userIdParamSchema), catchAsync(activityController.getRecentActivities));
router.delete('/:userId', validateRequest(userIdParamSchema), catchAsync(activityController.clearActivities));

export default router;