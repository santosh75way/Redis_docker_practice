import { z } from 'zod';

export const addLocationSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Location name is required'),
    longitude: z.number().min(-180).max(180),
    latitude: z.number().min(-90).max(90),
  })
});

export const searchNearbySchema = z.object({
  query: z.object({
    longitude: z.string().transform(Number),
    latitude: z.string().transform(Number),
    radius: z.string().transform(Number).optional().default(10 as any),
    unit: z.enum(['m', 'km', 'mi', 'ft']).optional().default('km'),
  })
});
