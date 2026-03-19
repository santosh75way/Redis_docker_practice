import { z } from 'zod';

export const trackPageViewSchema = z.object({
  body: z.object({
    page: z.string().min(1, 'Page identifier is required'),
    userId: z.string().min(1, 'User ID or session ID required'),
  })
});

export const trackPermissionsSchema = z.object({
  body: z.object({
    permissionBit: z.number().int().min(0).max(31, 'Bit must be between 0 and 31'),
    value: z.number().int().min(0).max(1, 'Value must be 0 or 1'),
  })
});

export const trackApiHitSchema = z.object({
  body: z.object({
    endpoint: z.string().min(1, 'Endpoint is required'),
    responseTime: z.number().positive(),
  })
});
