import type { LoginDetails, ResponseDetails, UserDetails } from "../interfaces";
import { postApi } from "./axios";

export const registerUser = async (registerData: UserDetails) => {
  const response = await postApi<ResponseDetails>("/auth/register", registerData);
  return response.data;
};

export const loginUser = async (loginData: LoginDetails) => {
  const response = await postApi<ResponseDetails>("/auth/login", loginData);
  return response.data;
};
