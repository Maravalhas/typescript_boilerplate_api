import dotenv from "dotenv";
dotenv.config();

interface Env {
  DATABASE_URL: string;
  CLIENT_ID: string;
  CLIENT_SECRET: string;
  OAUTH_TOKEN_URL: string;
  OAUTH_ID_URL: string;
  REDIRECT_URI: string;
  ORIGIN: string;
  PORT: number;
}

export default {
  DATABASE_URL: process.env.DATABASE_URL,
  CLIENT_ID: process.env.CLIENT_ID,
  CLIENT_SECRET: process.env.CLIENT_SECRET,
  OAUTH_TOKEN_URL: process.env.OAUTH_TOKEN_URL,
  OAUTH_ID_URL: process.env.OAUTH_ID_URL,
  REDIRECT_URI: process.env.REDIRECT_URI,
  ORIGIN: process.env.ORIGIN,
  PORT: +process.env.PORT! || 3000,
} as Env;
