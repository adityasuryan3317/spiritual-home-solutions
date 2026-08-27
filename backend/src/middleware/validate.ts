import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';

export function validate(schema: AnyZodObject) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params
      });

      if (parsed.body !== undefined) req.body = parsed.body;
      if (parsed.query !== undefined && typeof req.query === 'object') {
        for (const key of Object.keys(req.query)) {
          delete req.query[key];
        }
        Object.assign(req.query, parsed.query);
      }
      if (parsed.params !== undefined && typeof req.params === 'object') {
        Object.assign(req.params, parsed.params);
      }

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const fields: Record<string, string[]> = {};
        for (const issue of error.issues) {
          // Remove the first path segment (body/query/params) for cleaner field keys
          const path = issue.path.slice(1).join('.') || issue.path.join('.');
          if (!fields[path]) {
            fields[path] = [];
          }
          fields[path].push(issue.message);
        }

        res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Validation failed on input data',
            fields
          }
        });
        return;
      }
      next(error);
    }
  };
}
