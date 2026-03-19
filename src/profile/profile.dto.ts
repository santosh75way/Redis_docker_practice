import { z } from 'zod';

export const userIdParamSchema = z.object({
  params: z.object({ userId: z.string().min(1) })
});

export const updateProfileSchema = z.object({
  params: z.object({ userId: z.string().min(1) }),
  body: z.object({
    theme: z.enum(['light', 'dark']).optional(),
    language: z.string().length(2).optional(),
    notifications: z.boolean().optional(),
  }).strict()
});