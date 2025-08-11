import type { Request, Response } from "express";
import { ResponseError } from "./errors";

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
    expressMiddleware(req, res, next).catch((err: Error) => next(err));
}
