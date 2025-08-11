export type OauthTokenResponse = {
  access_token: string;
  refresh_token: string;
};

export type OauthTokenValidationResponse = {
  name: string;
  email: string;
  picture: string;
};
