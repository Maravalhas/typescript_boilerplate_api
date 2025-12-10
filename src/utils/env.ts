import dotenv from "dotenv";
dotenv.config();

interface Env {
  DATABASE_URL: string;
  ORIGIN: string;
  PORT: number;
}

export default {
  DATABASE_URL: process.env.DATABASE_URL,
  ORIGIN: process.env.ORIGIN,
  PORT: +process.env.PORT! || 3000,
} as Env;
