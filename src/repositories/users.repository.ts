import { User } from "../models/user";
import prisma from "../utils/prisma";

async function getUserById(id: string) {
  const user = await prisma.users.findUnique({
    where: {
      id,
      active: true,
    },
  });

  if (!user) {
    return;
  }

  return new User(user.id, user.email, user.name, user.password);
}

async function getUserByEmail(email: string) {
  const user = await prisma.users.findUnique({
    where: {
      email,
      active: true,
    },
  });

  if (!user) {
    return;
  }

  return new User(user.id, user.email, user.name, user.password);
}

export default {
  getUserById,
  getUserByEmail,
};
