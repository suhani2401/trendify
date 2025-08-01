import { deleteApi, getApi, postApi } from "@/api/axios";
import type { CreateCommentDetails, ResponseDetails } from "@/interfaces";

export const createPost = async (postData: FormData) => {
  const response = await postApi<ResponseDetails>("/feed/create-post", postData);
  return response.data;
};

export const listPost = async () => {
  const response = await getApi<ResponseDetails>('/feed/posts');
  return response.data;
}

export const likePost = async (post_id: string) => {
  const response = await postApi<ResponseDetails>('/feed/likes', {post_id});
  return response.data;
}

export const removeLike = async (post_id: string) => {
  const response = await deleteApi<ResponseDetails>('/feed/remove-like', { post_id });
  return response.data;
}

export const addComment = async (commentData: CreateCommentDetails) => {
  const response = await postApi<ResponseDetails>('/feed/add-comments', commentData);
  return response.data;
}

export const listComments = async (post_id: string) => {
  const response = await postApi<ResponseDetails>('/feed/comments', { post_id });
  return response.data;
}