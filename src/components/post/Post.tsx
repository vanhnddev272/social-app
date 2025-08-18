// app/(protected)/feed/Post.tsx
"use client";

import { PostType } from "@/types/type";
import { Ellipsis } from "lucide-react";
import Image from "next/image";
import PostGallery from "./PostImages";

export default function Post({ post }: { post: PostType }) {
  const images = [
    "https://phongvu.vn/cong-nghe/wp-content/uploads/2025/05/meme-cho-nudaeng-28.jpg",
    "https://phongvu.vn/cong-nghe/wp-content/uploads/2025/05/meme-cho-nudaeng-27.jpg",
    "https://phongvu.vn/cong-nghe/wp-content/uploads/2025/05/meme-cho-nudaeng-4.jpg",
    "https://phongvu.vn/cong-nghe/wp-content/uploads/2025/05/meme-cho-nudaeng-1.jpg",
  ];

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Image
            src={post.user.image}
            alt={post.user.name}
            width={40}
            height={40}
            className="rounded-full"
          />
          <div>
            <p className="font-semibold">{post.user.name}</p>
            <p className="text-sm text-gray-500">
              {new Date(post.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
        <Ellipsis width={20} className="cursor-pointer" />
      </div>
      <p className="text-gray-800">{post.content}</p>
      {images?.length > 0 && <PostGallery imageUrls={images} />}
    </div>
  );
}
