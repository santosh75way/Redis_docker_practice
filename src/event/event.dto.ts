import { z } from 'zod';

export const streamParamSchema = z.object({
  params: z.object({ streamName: z.string().min(1) }),
  query: z.object({ count: z.string().transform(Number).optional().default(10 as any) }).optional()
});

export const publishEventSchema = z.object({
  params: z.object({ streamName: z.string().min(1) }),
  body: z.object({
    type: z.string().min(1, 'Event type cannot be empty'),
    payload: z.record(z.string(), z.any()).optional(),
  })
});