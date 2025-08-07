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

export const getFollowers = async (searchString: string) => {
  const response = await postApi<ResponseDetails>("/friends/followers", {searchString});
  return response.data;
};

export const getFollowings = async (searchString: string) => {
  const response = await postApi<ResponseDetails>("/friends/followings", {searchString});
  return response.data;
};