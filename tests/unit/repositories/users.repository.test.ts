import usersRepository from "../../../src/repositories/users.repository";
import { ResponseError } from "../../../src/utils/errors";
import { singleUser } from "../../mocks";
import { prismaMock } from "../../config/setup";

describe("Users Repository", () => {
  describe("getUserByEmail", () => {
    const email = "email@example.com";

    it("should return a user", async () => {
      const user = await usersRepository.getUserByEmail(email);

      expect(user).toEqual(singleUser);
      expect(prismaMock.users.findUnique).toHaveBeenCalledWith({
        where: { email },
      });
    });

    it("should throw when no user is found", async () => {
      prismaMock.users.findUnique.mockResolvedValueOnce(null);

      await expect(usersRepository.getUserByEmail(email)).rejects.toThrow(
        new ResponseError("USER_NOT_FOUND").message
      );
      expect(prismaMock.users.findUnique).toHaveBeenCalledWith({
        where: { email },
      });
    });
  });

  describe("getUserById", () => {
    const id = 1;

    it("should return a user", async () => {
      const user = await usersRepository.getUserById(id);

      expect(user).toEqual(singleUser);
      expect(prismaMock.users.findUnique).toHaveBeenCalledWith({
        where: { id },
      });
    });

    it("should throw when no user is found", async () => {
      prismaMock.users.findUnique.mockResolvedValueOnce(null);

      await expect(usersRepository.getUserById(id)).rejects.toThrow(
        new ResponseError("USER_NOT_FOUND").message
      );
      expect(prismaMock.users.findUnique).toHaveBeenCalledWith({
        where: { id },
      });
    });
  });
});
