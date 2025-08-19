// app/(protected)/feed/Post.tsx
"use client";

import { PostType } from "@/types/type";
import { Ellipsis, Heart, MessageCircle, Share, Trash2 } from "lucide-react";
import Image from "next/image";
import PostGallery from "./PostImages";
import { Button } from "@/components/ui/button";
import {
  likePost,
  unlikePost,
  deletePost,
  getLikeCount,
} from "@/services/feed";
import { useState } from "react";

interface PostProps {
  post: PostType;
  isLiked?: boolean;
  onUpdate?: (updatedPost: Partial<PostType>) => void;
  onDelete?: () => void;
}

export default function Post({
  post,
  isLiked: initialIsLiked = false,
  onUpdate,
  onDelete,
}: PostProps) {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [likesCount, setLikesCount] = useState(getLikeCount(post));
  const [isDeleting, setIsDeleting] = useState(false);

  const handleLike = async () => {
    try {
      if (isLiked) {
        await unlikePost(post._id);
        setLikesCount((prev) => prev - 1);
      } else {
        await likePost(post._id);
        setLikesCount((prev) => prev + 1);
      }
      setIsLiked(!isLiked);

      if (onUpdate) {
        onUpdate({
          likes: isLiked
            ? post.likes.filter((id) => id !== post.author._id)
            : [...post.likes, post.author._id],
        });
      }
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      setIsDeleting(true);
      await deletePost(post._id);
      if (onDelete) {
        onDelete();
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm space-y-3">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <Image
            src={post.author.avatar || "/images/default-avatar.png"}
            alt={post.author.username || post.author.email}
            width={40}
            height={40}
            className="rounded-full object-cover w-10 h-10"
          />
          <div>
            <p className="font-semibold">
              {post.author.username || post.author.email}
            </p>
            <p className="text-sm text-muted-foreground">
              {post.author.username && `@${post.author.username}`}
            </p>
            <p className="text-xs text-muted-foreground">
              {new Date(post.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              disabled={isDeleting}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
          <Button variant="ghost" size="sm">
            <Ellipsis className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>

      {post.images && post.images.length > 0 && (
        <PostGallery imageUrls={post.images} />
      )}

      <div className="flex items-center justify-between pt-2 border-t">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={`flex items-center gap-1 ${
              isLiked ? "text-red-500" : "text-gray-500"
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
            <span>{likesCount}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1 text-gray-500"
          >
            <MessageCircle className="w-4 h-4" />
            <span>0</span>
          </Button>
        </div>

        <Button variant="ghost" size="sm" className="text-gray-500">
          <Share className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
