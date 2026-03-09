import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  statusCode?: number;
  code?: string;
  field?: string;
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_SERVER_ERROR';
  const message = err.message || 'Something went wrong';
  const field = err.field;

  console.error(`[Error] ${code}: ${message}`, err.stack);

  res.status(statusCode).json({
    status: 'error',
    code,
    message,
    field,
  });
};
