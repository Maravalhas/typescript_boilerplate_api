import { singleUser } from "../mocks";

export const prismaMock = {
  users: {
    findUnique: vi.fn().mockResolvedValue(singleUser),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
};

export const axiosMock = {
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
};

export const envMock = {
  DATABASE_URL: "mocked_database_url",
  CLIENT_ID: "mocked_client_id",
  CLIENT_SECRET: "mocked_client_secret",
  OAUTH_TOKEN_URL: "mocked_oauth_token_url",
  OAUTH_ID_URL: "mocked_oauth_id_url",
  REDIRECT_URI: "mocked_redirect_uri",
  ORIGIN: "http://localhost:3000",
  PORT: 3000,
};

vi.mock("../../src/utils/prisma", () => ({
  default: prismaMock,
}));

vi.mock("axios", () => ({
  default: axiosMock,
}));

vi.mock("../../src/utils/env", () => {
  return {
    default: envMock,
  };
});
