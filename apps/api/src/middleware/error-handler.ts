import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response';

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  console.error('[Error]', err.message, err.stack);

  if (err.name === 'SyntaxError' && 'body' in err) {
    return sendError(res, 400, 'Invalid JSON in request body.');
  }

  if (err.name === 'PrismaClientKnownRequestError') {
    return sendError(res, 400, 'Database operation failed.');
  }

  return sendError(
    res,
    500,
    process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message,
  );
}