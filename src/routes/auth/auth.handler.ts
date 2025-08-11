import { Request, Response } from "express";
import authService from "../../services/auth.service";

async function handleTokenRequest(req: Request, res: Response) {
  const { code, challenge } = req.query as {
    code?: string;
    challenge?: string;
  };

  if (!code || !challenge) {
    return res.status(400).json({
      error: "Missing code or challenge",
    });
  }

  const { access_token, refresh_token } = await authService.generateToken(
    code,
    challenge
  );

  res.cookie("refresh_token", refresh_token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 72 * 60 * 60 * 1000,
  });
  return res.status(200).json({
    access_token,
  });
}

async function handleRefreshToken(req: Request, res: Response) {
  const { refresh_token } = req.cookies;

  const { access_token } = await authService.refreshToken(refresh_token);

  return res.status(200).json({
    access_token,
  });
}

async function handleValidateToken(req: Request, res: Response) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "Unauthorized",
    });
  }

  const data = await authService.validateToken(token);

  return res.status(200).json(data);
}

export default {
  handleTokenRequest,
  handleRefreshToken,
  handleValidateToken,
};
