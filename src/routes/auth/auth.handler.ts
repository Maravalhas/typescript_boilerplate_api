import { Request, Response } from "express";
import authService from "../../services/auth.service";
import { ResponseError } from "../../utils/errors";
import { UserDTO } from "../../dtos/user";
import z from "zod";

async function handleTokenRequest(req: Request, res: Response) {
  const body = z.object({
    email: z.email(),
    password: z.string(),
  });

  const { data, success } = body.safeParse(req.body);

  if (!success) {
    throw new ResponseError("INVALID_PARAMETERS");
  }

  const { access_token } = await authService.authenticate(
    data.email,
    data.password
  );

  res.cookie("access_token", access_token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 24 * 60 * 60 * 1000,
  });

  return res.status(200).json();
}

async function handleValidateToken(_: Request, res: Response) {
  if (!res.locals.user) {
    throw new ResponseError("UNAUTHORIZED");
  }

  const dto = new UserDTO(res.locals.user);

  return res.status(200).json(dto.toJSON());
}

export default {
  handleTokenRequest,
  handleValidateToken,
};
