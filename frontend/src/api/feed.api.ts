import { postApi } from "./axios";

export const createPost = async (postData: FormData) => {
  const response = await postApi<FormData>("/feed/create-post", postData);
  return response.data;
};