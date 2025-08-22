import { ResponseError } from "../utils/errors";
import prisma from "../utils/prisma";

async function getUserById(id: number) {
  const user = await prisma.users.findUnique({
    where: {
      id,
    },
  });

  if (!user) {
    throw new ResponseError("USER_NOT_FOUND");
  }

  return user;
}

async function getUserByEmail(email: string) {
  const user = await prisma.users.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw new ResponseError("USER_NOT_FOUND");
  }

  return user;
}

export default {
  getUserById,
  getUserByEmail,
};
