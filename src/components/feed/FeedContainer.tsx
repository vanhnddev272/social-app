"use client";

import { useSession } from "next-auth/react";
import CreatePost from "./CreatePostBox";
import Post from "@/components/post/Post";
import { PostType } from "@/types/type";
import { useState } from "react";

export default function Feed() {
  const { data: session } = useSession();
  const [posts, setPosts] = useState<PostType[]>([]);

  const handlePost = (content: string) => {
    const newPost: PostType = {
      id: Date.now().toString(),
      user: {
        name: session?.user?.name || "Unknown",
        image: session?.user?.image || "/default-avatar.png",
      },
      content,
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <CreatePost onPost={handlePost} />
      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}
