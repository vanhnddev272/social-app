import instance from "./instance";
import { PostType, ApiPostResponse } from "@/types/type";

interface CreatePostPayload {
  content: string;
  images?: File[];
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

  if (data.images && data.images.length > 0) {
    // Send as FormData for file uploads
    const formData = new FormData();
    formData.append("content", data.content);

    data.images.forEach((image, index) => {
      formData.append("images", image);
    });

    const response = await instance.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } else {
    // Send as JSON for text-only posts
    const response = await instance.post(url, { content: data.content });
    return response.data;
  }
};

export const likePost = async (postId: string) => {
  const url = `/posts/${postId}/like`;
  const response = await instance.post(url);
  return response.data;
};

export const unlikePost = async (postId: string) => {
  const url = `/posts/${postId}/unlike`;
  const response = await instance.delete(url);
  return response.data;
};

export const deletePost = async (postId: string) => {
  const url = `/posts/${postId}`;
  const response = await instance.delete(url);
  return response.data;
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
