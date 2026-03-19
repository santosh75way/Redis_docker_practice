import redis from '../config/redis.js';

export const publishEvent = async (streamName: string, type: string, payload: Record<string, any>): Promise<string> => {
    // xadd adds a message to the stream. '*' auto-generates the ID.
    const eventId = await redis.xadd(
        `stream:${streamName}`, 
        '*', 
        'type', type, 
        'payload', JSON.stringify(payload)
    );
    return (eventId || '') as string;
};

export const getEvents = async (streamName: string, count: number = 10): Promise<any[]> => {
    // xrange gets a range of messages. '-' and '+' mean lowest and highest IDs.
    const events = await redis.xrange(`stream:${streamName}`, '-', '+', 'COUNT', count);
    
    return events.map(evt => {
        const id = evt[0];
        const fields = evt[1]; // array of [key1, val1, key2, val2...]
        
        const eventData: Record<string, any> = { id };
        for (let i = 0; i < fields.length; i += 2) {
            const key = fields[i];
            const val = fields[i+1];
            if (key === 'payload') {
                try {
                    eventData[key] = JSON.parse(val);
                } catch {
                    eventData[key] = val;
                }
            } else {
                eventData[key] = val;
            }
        }
        return eventData;
    });
};
