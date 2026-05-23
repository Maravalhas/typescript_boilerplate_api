import { PrismaClient } from "@prisma/client/extension";

export class AuthRepository {
  constructor(private readonly prisma: PrismaClient) {}
}
