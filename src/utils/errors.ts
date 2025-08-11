export type ResponseError = {
  code: number;
  message: string;
};

export function ResponseError(key: keyof typeof errors): ResponseError {
  return errors[key];
}

export const errors = {
  USER_NOT_FOUND: {
    code: 404,
    message: "User not found",
  },
};
