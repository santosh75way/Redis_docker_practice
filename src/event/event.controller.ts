import { Request, Response } from 'express';
import * as eventService from './event.service.js';

export const publishEvent = async (req: Request, res: Response): Promise<void> => {
    const streamName = req.params.streamName as string;
    const { type, payload } = req.body;
    
    const eventId = await eventService.publishEvent(streamName, type, payload || {});
    
    res.status(201).json({
        message: 'Event published',
        data: { eventId }
    });
};

export const getEvents = async (req: Request, res: Response): Promise<void> => {
    const streamName = req.params.streamName as string;
    const count = parseInt(req.query.count as string) || 10;
    
    const events = await eventService.getEvents(streamName, count);
    
    res.status(200).json({
        message: 'Events retrieved',
        data: events
    });
};
