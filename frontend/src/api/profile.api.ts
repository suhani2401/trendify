import type { ResponseDetails } from "@/interfaces";
import { getApi } from "./axios";

export const getPostsForProfile = async () => {
  const response = await getApi<ResponseDetails>("/profile/posts");
  return response.data;
};