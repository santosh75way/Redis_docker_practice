import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import * as settingsController from './settings.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { updateSettingSchema, getSettingSchema } from './settings.dto.js';

const router = express.Router();

router.post('/', validateRequest(updateSettingSchema), catchAsync(settingsController.setSetting));
router.get('/:key', validateRequest(getSettingSchema), catchAsync(settingsController.getSetting));
router.delete('/:key', validateRequest(getSettingSchema), catchAsync(settingsController.deleteSetting));

export default router;
