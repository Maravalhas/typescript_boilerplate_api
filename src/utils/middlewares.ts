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

export function promiseErrorHandler(...expressMiddlewares: Function[]) {
  return expressMiddlewares.map(
    (middleware) => (req: Request, res: Response, next: Function) =>
      middleware(req, res, next).catch((err: Error) => {
        if (!(err instanceof ResponseError)) {
          logger.error(req.baseUrl, err);
          next(new ResponseError("GENERAL_ERROR"));
        } else {
          next(err);
        }
      })
  );
}

export async function validateAuthentication(
  req: Request,
  res: Response,
  next: Function
) {
  const token = req.cookies.access_token;

  if (!token) {
    next(new ResponseError("NO_TOKEN_PROVIDED"));
    return;
  }

  const data = await authService.validateToken(token);

  if (!data) {
    next(new ResponseError("UNAUTHORIZED"));
    return;
  }

  res.locals.user = data;

  next();
}
