import { z } from 'zod';

export const boardParamSchema = z.object({
  params: z.object({ boardId: z.string().min(1) }),
  query: z.object({ limit: z.string().transform(Number).optional().default(10 as any) }).optional()
});

export const boardUserParamSchema = z.object({
  params: z.object({ boardId: z.string().min(1), userId: z.string().min(1) })
});

export const updateScoreSchema = z.object({
  params: z.object({ boardId: z.string().min(1), userId: z.string().min(1) }),
  body: z.object({
    score: z.number().int('Score must be an integer').positive('Score must be positive'),
  })
});