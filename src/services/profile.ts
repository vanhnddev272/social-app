import instance from "./instance";
import { ApiPostResponse, UserProfile } from "@/types/type";

interface GetUserPostsParams {
  userId: string;
  page?: number;
  limit?: number;
}

export const getUserPosts = async (
  params: GetUserPostsParams
): Promise<ApiPostResponse> => {
  const { userId, page = 1, limit = 10 } = params;
  const url = `/posts/user/${userId}?page=${page}&limit=${limit}`;
  const response = await instance.get(url);
  return response.data;
};

export const getUserProfileByUsername = async (
  username: string
): Promise<UserProfile> => {
  const url = `/users/profile/${username}`;
  const response = await instance.get(url);
  return response.data.user as UserProfile;
};
