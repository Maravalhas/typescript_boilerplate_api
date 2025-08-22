import authClient from "../clients/auth.client";
import usersRepository from "../repositories/users.repository";
import { ResponseError } from "../utils/errors";

async function generateToken(code: string, challenge: string) {
  return await authClient.generateToken(code, challenge).catch(() => {
    throw new ResponseError("GENERAL_ERROR");
  });
}

async function refreshToken(refresh_token: string) {
  return await authClient.refreshToken(refresh_token).catch(() => {
    throw new ResponseError("GENERAL_ERROR");
  });
}

async function validateToken(access_token: string) {
  const userData = await authClient.validateToken(access_token).catch(() => {
    throw new ResponseError("GENERAL_ERROR");
  });

  return await usersRepository.getUserByEmail(userData.email);
}

export default {
  generateToken,
  refreshToken,
  validateToken,
};
