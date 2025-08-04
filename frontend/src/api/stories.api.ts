import type { ResponseDetails } from "@/interfaces";
import { getApi, postApi } from "./axios";

export const createStory = async (storyData: FormData) => {
  const response = await postApi<ResponseDetails>("/feed/create-story", storyData);
  return response.data;
};

export const listStory = async () => {
  const response = await getApi<ResponseDetails>('/feed/stories');
  return response.data;
}
