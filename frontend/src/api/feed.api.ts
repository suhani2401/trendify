import { getApi, postApi } from "@/api/axios";
import type { ResponseDetails } from "@/interfaces";

export const createPost = async (postData: FormData) => {
  const response = await postApi<ResponseDetails>("/feed/create-post", postData);
  return response.data;
};

export const listPost = async () => {
  const response = await getApi<ResponseDetails>('/feed/posts');
  return response.data;
}