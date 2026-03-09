import { Request, Response, NextFunction } from 'express';
import humps from 'humps';

/**
 * Middleware to convert response body keys to snake_case.
 */
export const responseFormatter = (req: Request, res: Response, next: NextFunction) => {
  const originalJson = res.json;

  res.json = function (body: any) {
    if (body && typeof body === 'object') {
      body = humps.decamelizeKeys(body);
    }
    return originalJson.call(this, body);
  };

  next();
};
