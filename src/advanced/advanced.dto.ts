import { z } from 'zod';

export const saveJsonSchema = z.object({
  body: z.object({
    key: z.string().min(1, 'Key is required'),
    path: z.string().optional().default('$'),
    data: z.record(z.string(), z.any()).or(z.array(z.any()))
  })
});

export const getJsonSchema = z.object({
  query: z.object({
    path: z.string().optional().default('$')
  }),
  params: z.object({
    key: z.string().min(1, 'Key is required')
  })
});

export const checkUsernameSchema = z.object({
  params: z.object({
    username: z.string().min(1, 'Username is required')
  })
});

export const reserveUsernameSchema = z.object({
  body: z.object({
    username: z.string().min(1, 'Username is required')
  })
});
