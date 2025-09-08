export type PostType = {
  _id: string;
  content: string;
  images?: string[];
  author: {
    _id: string;
    email: string;
    avatar?: string;
    bio?: string;
    phone?: string;
    username?: string;
    followers: string[];
    following: string[];
    updatedAt: string;
  };
  likes: string[];
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type ApiPostResponse = {
  message: string;
  posts: PostType[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type UserProfile = {
  _id: string;
  email: string;
  avatar?: string;
  bio?: string;
  phone?: string;
  username?: string;
  location?: string;
  website?: string;
  dateOfBirth?: string;
  followers: string[];
  following: string[];
  updatedAt: string;
  createdAt?: string;
  __v?: number;
};

export type ProfileStats = {
  posts: number;
  followers: number;
  following: number;
};
