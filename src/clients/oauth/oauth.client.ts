import { createRemoteJWKSet, jwtVerify } from "jose";

import { ENV } from "@/shared/env";
import env from "@/shared/env";

export class OauthClient {
  private env: ENV;

  private readonly JWKS = createRemoteJWKSet(
    new URL(`${env.OAUTH_JWKS_URL}/.well-known/jwks.json`),
  );

  constructor(env: ENV) {
    this.env = env;
  }

  async validateIdToken(idToken: string) {
    try {
      const { payload } = await jwtVerify(idToken, this.JWKS, {
        issuer: this.env.OAUTH_ISSUERS,
        audience: this.env.CLIENT_ID,
      });

      if (!payload.sub) {
        throw new Error("Missing subject (sub)");
      }

      return {
        id: payload.sub,
        email: payload.email,
      };
    } catch (err) {
      return undefined;
    }
  }
}

const oauthClient = new OauthClient(env);

export default oauthClient;
