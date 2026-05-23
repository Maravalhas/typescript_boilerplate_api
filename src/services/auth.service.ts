import oauthClient, { OauthClient } from "@/clients/oauth/oauth.client";
import env, { ENV } from "@/shared/env";

export class AuthService {
  constructor(
    private readonly env: ENV,
    private readonly oauthClient: OauthClient,
  ) {}

  generateToken(code: string, challenge: string) {
    return;
  }

  validateToken(token: string) {
    return this.oauthClient.validateIdToken(token);
  }
}

const authService = new AuthService(env, oauthClient);

export default authService;
