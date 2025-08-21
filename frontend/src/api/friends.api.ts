import type { ResponseDetails } from "@/interfaces";
import { getApi, postApi } from "./axios";

export const listSuggestions = async () => {
  const response = await getApi<ResponseDetails>("/friends/suggestions");
  return response.data;
}

export const addFollowers = async (following_id: string) => {
  const response = await postApi<ResponseDetails>("/friends/add-follower", { following_id });
  return response.data;
};

export const getFollowers = async () => {
  const response = await getApi<ResponseDetails>("/friends/followers");
  return response.data;
};

export const getFollowings = async () => {
  const response = await getApi<ResponseDetails>("/friends/followings");
  return response.data;
};