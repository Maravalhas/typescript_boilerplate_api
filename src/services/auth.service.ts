import authClient from "../clients/auth.client";
import usersRepository from "../repositories/users.repository";

async function generateToken(code: string, challenge: string) {
  return await authClient.generateToken(code, challenge);
}

async function refreshToken(refresh_token: string) {
  return await authClient.refreshToken(refresh_token);
}

async function validateToken(access_token: string) {
  const userData = await authClient.validateToken(access_token);

  return await usersRepository.getUserByEmail(userData.email);
}

export default {
  generateToken,
  refreshToken,
  validateToken,
};
