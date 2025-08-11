import axios from "axios";
import env from "../utils/env";

import {
  OauthTokenResponse,
  OauthTokenValidationResponse,
} from "../models/auth";

async function generateToken(code: string, challenge: string) {
  const form = new FormData();

  form.append("client_id", env.CLIENT_ID);
  form.append("client_secret", env.CLIENT_SECRET);
  form.append("redirect_uri", env.REDIRECT_URI);
  form.append("grant_type", "authorization_code");
  form.append("code", code);
  form.append("code_verifier", challenge);

  const response = await axios.post<OauthTokenResponse>(
    env.OAUTH_TOKEN_URL,
    form
  );

  return response.data;
}

async function refreshToken(refresh_token: string) {
  const form = new FormData();

  form.append("client_id", env.CLIENT_ID);
  form.append("client_secret", env.CLIENT_SECRET);
  form.append("grant_type", "refresh_token");
  form.append("refresh_token", refresh_token);

  const response = await axios.post<{
    access_token: string;
  }>(env.OAUTH_TOKEN_URL, form);

  return response.data;
}

async function validateToken(token: string) {
  const response = await axios.get<OauthTokenValidationResponse>(
    env.OAUTH_ID_URL,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}

export default {
  generateToken,
  refreshToken,
  validateToken,
};
