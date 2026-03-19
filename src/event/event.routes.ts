import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import * as eventController from './event.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { publishEventSchema, streamParamSchema } from './event.dto.js';

const router = express.Router();

router.post('/:streamName', validateRequest(publishEventSchema), catchAsync(eventController.publishEvent));
router.get('/:streamName', validateRequest(streamParamSchema), catchAsync(eventController.getEvents));

export default router;