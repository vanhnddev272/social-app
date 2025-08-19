
import instance from "./instance";

interface CreatePostPayload {
  content: string;
  images?: string[];
}

export const createPost = async (data: CreatePostPayload) => {
  const url = `/posts`;
  return instance.post(url, data);
};

export const getPosts = async (page: number = 1) => {
  const url = `/posts?page=${page}`;
  return instance.get(url);
};