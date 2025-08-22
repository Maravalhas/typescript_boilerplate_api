import type { Request, Response } from "express";
import { ResponseError } from "./errors";
import authService from "../services/auth.service";
import logger from "./logger";

export function expressErrorHandler(
  err: ResponseError,
  req: Request,
  res: Response,
  _: Function
) {
  res.status(err.code).json({ message: err.message });
}

export function promiseErrorHandler(expressMiddleware: Function) {
  return (req: Request, res: Response, next: Function) =>
    expressMiddleware(req, res, next).catch((err: Error) => {
      logger.error(req.path, err);
      if (!(err instanceof ResponseError)) {
        next(new ResponseError("GENERAL_ERROR"));
      } else {
        next(err);
      }
    });
}

export async function validateAuthentication(
  req: Request,
  res: Response,
  next: Function
) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    next(new ResponseError("NO_TOKEN_PROVIDED"));
    return;
  }

  const data = await authService.validateToken(token).catch(() => {});

  if (!data) {
    next(new ResponseError("UNAUTHORIZED"));
    return;
  }

  res.locals.user = data;

  next();
}
