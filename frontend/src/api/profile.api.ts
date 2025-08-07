import type { ResponseDetails } from "@/interfaces";
import { getApi } from "./axios";

export const ProfileDetails = async () => {
  const response = await getApi<ResponseDetails>("/profile");
  return response.data;
};