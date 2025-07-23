import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

export const generalResultResponse = <T>(
  status: number,
  message: string,
  data: T
) => {
  return {
    status: status,
    message: message,
    data: data,
  };
};

export const generalErrorResponse = (status: number, message: string) => {
  return {
    status: status,
    message: message,
  };
};

export const generateJwtToken = <T>(data: T) => {
  return jwt.sign({ data }, process.env.JWT_SECRET!, {
    expiresIn: "1hr",
  });
};
