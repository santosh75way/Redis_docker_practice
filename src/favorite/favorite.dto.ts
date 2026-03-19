import { z } from 'zod';

export const userIdParamSchema = z.object({
  params: z.object({ userId: z.string().min(1) })
});

export const userItemParamSchema = z.object({
  params: z.object({ userId: z.string().min(1), itemId: z.string().min(1) })
});

export const favoriteSchema = z.object({
  params: z.object({ userId: z.string().min(1) }),
  body: z.object({
    itemId: z.string().min(1, 'Item ID cannot be empty'),
  })
});