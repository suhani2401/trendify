import type { LoginDetails, LoginResponseDetails, ResponseDetails, UserDetails } from "@/interfaces";
import { postApi } from "@/api/axios";

export const registerUser = async (registerData: UserDetails) => {
  const response = await postApi<ResponseDetails>("/auth/register", registerData);
  return response.data;
};

export const loginUser = async (loginData: LoginDetails) => {
  const response = await postApi<LoginResponseDetails>("/auth/login", loginData);
  return response.data;
};
