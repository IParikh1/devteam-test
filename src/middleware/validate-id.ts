import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { BadRequestError } from '../errors/app-error';

const uuidSchema = z.string().uuid('Invalid ID format - must be a valid UUID');

/**
 * Middleware to validate that the :id parameter is a valid UUID.
 * Prevents injection attacks and provides clear error messages.
 */
export const validateId = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const result = uuidSchema.safeParse(req.params.id);

  if (!result.success) {
    next(new BadRequestError('Invalid ID format - must be a valid UUID'));
    return;
  }

  next();
};
