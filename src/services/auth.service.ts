import bcrypt from "bcryptjs";
import jwt from "../utils/jwt";
import { ResponseError } from "../utils/errors";

import { User } from "../models/user";

import usersRepository from "../repositories/users.repository";

type TokenPayload = {
  id: string;
  email: string;
};

async function authenticate(email: string, password: string) {
  const user = await usersRepository.getUserByEmail(email);

  if (!user) {
    throw new ResponseError("INVALID_CREDENTIALS");
  }

  const isPasswordValid = await bcrypt.compareSync(password, user.password);

  if (!isPasswordValid) {
    throw new ResponseError("INVALID_CREDENTIALS");
  }

  const { access_token } = await generateToken(user);

  return { user, access_token };
}

async function validateToken(access_token: string) {
  let data: TokenPayload;

  try {
    data = jwt.verifyToken(access_token) as TokenPayload;
  } catch (error) {
    throw new ResponseError("UNAUTHORIZED");
  }

  return await usersRepository.getUserByEmail(data.email);
}

async function generateToken(user: User) {
  const access_token = jwt.generateToken(
    { id: user.id, email: user.email } as TokenPayload,
    "1d"
  );

  return { access_token };
}

export default {
  authenticate,
  validateToken,
};
