import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import * as locationController from './location.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { addLocationSchema, searchNearbySchema } from './location.dto.js';

const router = express.Router();

router.post('/:category', validateRequest(addLocationSchema), catchAsync(locationController.addLocation));
router.get('/:category/nearby', validateRequest(searchNearbySchema), catchAsync(locationController.searchNearby));

export default router;
