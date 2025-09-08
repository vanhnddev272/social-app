import instance from "./instance";
import { ApiPostResponse, UserProfile } from "@/types/type";

interface GetUserPostsParams {
  userId: string;
  page?: number;
  limit?: number;
}

export interface UpdateProfileData {
  username: string;
  bio: string;
  phone: string;
  email?: string;
  avatar?: string;
  location?: string;
  website?: string;
  dateOfBirth?: string;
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

export const getCurrentUserProfile = async (): Promise<UserProfile> => {
  const response = await instance.get("/users/profile");
  return response.data.user as UserProfile;
};

export const updateProfile = async (
  profileData: UpdateProfileData
): Promise<UserProfile> => {
  const response = await instance.put("/users/profile", profileData);
  return response.data;
};

export const uploadAvatar = async (
  avatarFile: File
): Promise<{ avatar: string }> => {
  const formData = new FormData();
  formData.append("avatar", avatarFile);

  const response = await instance.post("/users/avatar", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: (progressEvent) => {
      const progress = Math.round(
        (progressEvent.loaded * 100) / (progressEvent.total || 1)
      );
      console.log(`Upload progress: ${progress}%`);
      return progress;
    },
  });
  return response.data;
};
