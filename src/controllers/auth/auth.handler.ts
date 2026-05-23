import { Request, Response } from "express";
import z from "zod";

import { promiseErrorHandler } from "@/shared/middlewares";
import authService from "@services/auth.service";

export const generateToken = promiseErrorHandler(
  (req: Request, res: Response) => {
    const { code, challenge } = z
      .object({
        code: z.string(),
        challenge: z.string(),
      })
      .parse(req.body);

    const token = authService.generateToken(code, challenge);

    res.json({ token });
  },
);

export const validateToken = promiseErrorHandler(
  async (req: Request, res: Response) => {
    const { token } = req.cookies;

    const user = await authService.validateToken(token);

    if (!user) {
      return res.status(401).json({ error: "Invalid token" });
    }

    res.json({ user });
  },
);
