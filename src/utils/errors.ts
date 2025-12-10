export const errors = {
  // GENERIC
  INVALID_PARAMETERS: {
    code: 400,
    message: "Invalid parameters",
  },
  UNAUTHORIZED: {
    code: 401,
    message: "Unauthorized",
  },
  NO_TOKEN_PROVIDED: {
    code: 401,
    message: "No token provided",
  },
  INVALID_CREDENTIALS: {
    code: 401,
    message: "Invalid credentials",
  },
  INVALID_TOKEN: {
    code: 401,
    message: "Invalid token",
  },
  GENERAL_ERROR: {
    code: 500,
    message: "An unexpected error occurred",
  },

  // USERS
  USER_NOT_FOUND: {
    code: 404,
    message: "User not found",
  },
};

export class ResponseError {
  code: number;
  message: string;

  constructor(key: keyof typeof errors, customMessage?: string) {
    const error = errors[key];
    this.code = error.code;
    this.message = `${error.message}${
      customMessage ? `: ${customMessage}` : ""
    }`;
  }
}
