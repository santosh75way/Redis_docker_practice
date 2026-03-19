import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import * as analyticsController from './analytics.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { 
    trackPageViewSchema, 
    trackPermissionsSchema, 
    trackApiHitSchema 
} from './analytics.dto.js';

const router = express.Router();

// Bitmaps: Daily Active Users
router.post('/activity/:userId', catchAsync(analyticsController.trackActivity));
router.get('/activity', catchAsync(analyticsController.getDau));

// HyperLogLogs: Unique Page Views
router.post('/pageviews', validateRequest(trackPageViewSchema), catchAsync(analyticsController.trackPageView));
router.get('/pageviews', catchAsync(analyticsController.getPageViews));

// Bitfields: User Permissions
router.post('/permissions/:userId', validateRequest(trackPermissionsSchema), catchAsync(analyticsController.setPermission));
router.get('/permissions/:userId', catchAsync(analyticsController.getPermissions));

// TimeSeries: API hits
router.post('/metrics/api', validateRequest(trackApiHitSchema), catchAsync(analyticsController.trackApiHit));

export default router;
