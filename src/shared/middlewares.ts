import type { Request, Response } from "express";
import { ResponseError } from "@/shared/errors";
import logger from "@/shared/logger";

export function expressErrorHandler(
  err: ResponseError,
  req: Request,
  res: Response,
  _: Function,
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
      }),
  );
}
