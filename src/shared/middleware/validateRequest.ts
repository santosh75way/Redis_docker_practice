import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';

export const validateRequest = (schema: ZodSchema) => 
  (req: Request, res: Response, next: NextFunction): void => {
      try {
          const parsed: any = schema.parse({
              body: req.body,
              query: req.query,
              params: req.params,
          });
          req.body = parsed.body || req.body;
          req.query = parsed.query || req.query;
          req.params = parsed.params || req.params;
          next();
      } catch (error) {
          if (error instanceof ZodError) {
              const zodError: any = error;
              res.status(400).json({
                  message: 'Validation failed',
                  errors: zodError.errors.map((err: any) => ({
                      field: err.path.join('.'),
                      message: err.message,
                  }))
              });
              return;
          }
          next(error);
      }
};
