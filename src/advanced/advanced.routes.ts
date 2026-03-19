import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import * as advancedController from './advanced.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { 
    saveJsonSchema, 
    getJsonSchema, 
    checkUsernameSchema, 
    reserveUsernameSchema 
} from './advanced.dto.js';

const router = express.Router();

// JSON config endpoints
router.post('/json', validateRequest(saveJsonSchema), catchAsync(advancedController.saveJson));
router.get('/json/:key', validateRequest(getJsonSchema), catchAsync(advancedController.getJson));

// Bloom Filter username checking endpoints
router.post('/usernames/reserve', validateRequest(reserveUsernameSchema), catchAsync(advancedController.reserveUsername));
router.get('/usernames/:username', validateRequest(checkUsernameSchema), catchAsync(advancedController.checkUsernameAvailability));

export default router;
