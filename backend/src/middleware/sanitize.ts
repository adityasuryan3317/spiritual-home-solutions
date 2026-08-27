import { Request, Response, NextFunction } from 'express';

function cleanObject(obj: Record<string, unknown>): void {
  for (const key of Object.keys(obj)) {
    if (key.startsWith('$') || key.includes('.')) {
      delete obj[key];
    } else {
      const val = obj[key];
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        cleanObject(val as Record<string, unknown>);
      } else if (Array.isArray(val)) {
        for (const item of val) {
          if (item && typeof item === 'object') {
            cleanObject(item as Record<string, unknown>);
          }
        }
      }
    }
  }
}

export function noSqlSanitize(req: Request, _res: Response, next: NextFunction): void {
  if (req.body && typeof req.body === 'object') {
    cleanObject(req.body as Record<string, unknown>);
  }
  if (req.params && typeof req.params === 'object') {
    cleanObject(req.params as Record<string, unknown>);
  }
  if (req.query && typeof req.query === 'object') {
    cleanObject(req.query as Record<string, unknown>);
  }
  next();
}
