"use client";

import { Card, CardContent } from "@/components/ui/card";
import { PostType } from "@/types/type";
import Post from "@/components/post/Post";
import { isPostLikedByUser } from "@/services/feed";
import { useSession } from "next-auth/react";

interface ProfilePostsProps {
  posts: PostType[];
  onUpdate?: (postId: string, updatedPost: Partial<PostType>) => void;
  onDelete?: (postId: string) => void;
}

export default function ProfilePosts({
  posts,
  onUpdate,
  onDelete,
}: ProfilePostsProps) {
  const { data: session } = useSession();

  if (posts.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="text-muted-foreground">
            <p className="text-lg mb-2">No posts yet</p>
            <p className="text-sm">
              When you create posts, they&apos;ll appear here.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Post
          key={post._id}
          post={post}
          isLiked={isPostLikedByUser(post, session?.user?.id)}
          onUpdate={(updatedPost) => onUpdate?.(post._id, updatedPost)}
          onDelete={() => onDelete?.(post._id)}
        />
      ))}
    </div>
  );
}
