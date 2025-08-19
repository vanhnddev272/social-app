import instance from "./instance";
import { PostType, ApiPostResponse } from "@/types/type";

interface CreatePostPayload {
  content: string;
  images?: string[];
}

interface GetUserFeedsParams {
  page?: number;
  limit?: number;
}

export const getUserFeeds = async (
  params: GetUserFeedsParams = {}
): Promise<ApiPostResponse> => {
  const { page = 1, limit = 10 } = params;
  const url = `/feeds?page=${page}&limit=${limit}`;
  const response = await instance.get(url);
  return response.data;
};

export const createPost = async (data: CreatePostPayload) => {
  const url = `/posts`;
  return instance.post(url, data);
};

export const likePost = async (postId: string) => {
  const url = `/posts/${postId}/like`;
  return instance.post(url);
};

export const unlikePost = async (postId: string) => {
  const url = `/posts/${postId}/unlike`;
  return instance.delete(url);
};

export const deletePost = async (postId: string) => {
  const url = `/posts/${postId}`;
  return instance.delete(url);
};

// Helper function to check if current user liked a post
export const isPostLikedByUser = (post: PostType, userId?: string): boolean => {
  if (!userId) return false;
  return post.likes.includes(userId);
};

// Helper function to get like count
export const getLikeCount = (post: PostType): number => {
  return post.likes.length;
};
