import authClient from "../../../src/clients/auth.client";
import { axiosMock, envMock } from "../../config/setup";

describe("Auth Client", () => {
  describe("generateToken", () => {
    const challenge = "random_challenge";
    const token = "mocked_token";

    const formDataArguments = {
      client_id: envMock.CLIENT_ID,
      client_secret: envMock.CLIENT_SECRET,
      redirect_uri: envMock.REDIRECT_URI,
      grant_type: "authorization_code",
      code: "mocked_code",
      code_verifier: challenge,
    };

    it("should request oauth endpoint with correct parameters", async () => {
      const formData = new FormData();
      Object.entries(formDataArguments).forEach(([key, value]) =>
        formData.append(key, value)
      );

      axiosMock.post.mockResolvedValueOnce({
        data: { access_token: token },
      });

      const { access_token } = await authClient.generateToken(
        envMock.CLIENT_ID,
        challenge
      );

      expect(access_token).toBe(token);

      expect(axiosMock.post.mock.calls[0][0]).toEqual(envMock.OAUTH_TOKEN_URL);
      expect(axiosMock.post.mock.calls[0][1]).toEqual(
        expect.objectContaining(formData)
      );
    });
  });
});
