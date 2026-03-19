import { z } from 'zod';

export const userIdParamSchema = z.object({
  params: z.object({ userId: z.string().min(1, 'User ID cannot be empty') })
});

export const logActivitySchema = z.object({
  params: z.object({ userId: z.string().min(1, 'User ID cannot be empty') }),
  body: z.object({
    action: z.string().min(1, 'Action description cannot be empty'),
    metadata: z.record(z.string(), z.any()).optional(),
  })
});