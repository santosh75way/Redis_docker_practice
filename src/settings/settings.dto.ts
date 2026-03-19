import { z } from 'zod';

export const updateSettingSchema = z.object({
  body: z.object({
    key: z.string().min(1, 'Key cannot be empty'),
    value: z.string().min(1, 'Value cannot be empty'),
    ttl: z.number().int().positive().optional(),
  })
});

export const getSettingSchema = z.object({
  params: z.object({
    key: z.string().min(1, 'Key cannot be empty'),
  })
});
