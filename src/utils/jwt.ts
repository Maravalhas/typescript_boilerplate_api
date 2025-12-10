import jwt from "jsonwebtoken";
import fs from "fs";

const PUBLIC_KEY = fs.readFileSync(
  __dirname + "/../../secrets/jwt.pub",
  "utf8"
);
const SECRET_KEY = fs.readFileSync(__dirname + "/../../secrets/jwt", "utf8");

function generateToken(
  payload: object,
  expiresIn: jwt.SignOptions["expiresIn"] = "1h"
): string {
  if (!SECRET_KEY) {
    throw new Error("SECRET_KEY is not defined in environment variables");
  }
  return jwt.sign(payload, SECRET_KEY, {
    expiresIn,
    algorithm: "RS256",
  });
}

function verifyToken(token: string): object | string {
  if (!SECRET_KEY) {
    throw new Error("SECRET_KEY is not defined in environment variables");
  }
  return jwt.verify(token, PUBLIC_KEY, {
    algorithms: ["RS256"],
  });
}

export default {
  generateToken,
  verifyToken,
};
