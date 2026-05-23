import dotenv from "dotenv";

dotenv.config();

export interface ENV {
  DATABASE_URL: string;
  ORIGIN: string;
  PORT: number;
  OAUTH_TOKEN_URL: string;
  OAUTH_ID_URL: string;
  OAUTH_JWKS_URL: string;
  OAUTH_ISSUERS: string;
  CLIENT_ID: string;
  CLIENT_SECRET: string;
}

export default {
  DATABASE_URL: process.env.DATABASE_URL,
  ORIGIN: process.env.ORIGIN,
  PORT: +process.env.PORT! || 3000,
  OAUTH_TOKEN_URL: process.env.OAUTH_TOKEN_URL,
  OAUTH_ID_URL: process.env.OAUTH_ID_URL,
  OAUTH_JWKS_URL: process.env.OAUTH_JWKS_URL,
  OAUTH_ISSUERS: process.env.OAUTH_ISSUERS,
  CLIENT_ID: process.env.CLIENT_ID,
  CLIENT_SECRET: process.env.CLIENT_SECRET,
} as ENV;
