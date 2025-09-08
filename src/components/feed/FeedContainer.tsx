"use client";

import { useSession } from "next-auth/react";
import Post from "@/components/post/Post";
import { PostType, ApiPostResponse } from "@/types/type";
import { isPostLikedByUser } from "@/services/feed";
import { Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import CreatePost from "./CreatePostBox";
import {
  useCreatePost,
  useDeletePostFromFeed,
  useFeedPosts,
} from "@/hooks/useFeed";
import { InfiniteData, useQueryClient } from "@tanstack/react-query";

export default function Feed() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useFeedPosts();

  console.log("data", data);
  const posts: PostType[] = data?.pages.flatMap((p) => p.posts) ?? [];

  const createPostMutation = useCreatePost();
  const deletePostMutation = useDeletePostFromFeed();

  const handlePost = async (content: string, images?: File[]) => {
    if (!session?.user) return;
    await createPostMutation.mutateAsync({ content, images });
  };

  const handleRefresh = () => {
    refetch();
  };

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  };

  const handlePostUpdate = (postId: string, updatedPost: Partial<PostType>) => {
    queryClient.setQueryData<InfiniteData<ApiPostResponse>>(
      ["feedPosts"],
      (old) => {
        if (!old) return old;
        return {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            posts: page.posts.map((p) =>
              p._id === postId ? { ...p, ...updatedPost } : p
            ),
          })),
        };
      }
    );
  };

  const handlePostDelete = (postId: string) => {
    deletePostMutation.mutate(postId);
  };

  if (isError && posts.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-4">
        <div className="text-center space-y-4">
          <p className="text-red-500">
            Failed to load posts. Please try again.
          </p>
          <Button onClick={handleRefresh} variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Feed</h1>
        <Button
          onClick={handleRefresh}
          variant="outline"
          size="sm"
          disabled={isLoading}
        >
          <RefreshCw
            className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      <CreatePost onPost={handlePost} />

      {isLoading && posts.length === 0 ? (
        <div className="flex justify-center py-8">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <Post
              key={post._id}
              post={post}
              isLiked={isPostLikedByUser(post, session?.user?.user?._id)}
              onUpdate={(updatedPost) =>
                handlePostUpdate(post._id, updatedPost)
              }
              onDelete={() => handlePostDelete(post._id)}
            />
          ))}

          {hasNextPage && (
            <div className="text-center py-4">
              <Button
                onClick={loadMore}
                variant="outline"
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Load More"
                )}
              </Button>
            </div>
          )}

          {!hasNextPage && posts.length > 0 && (
            <div className="text-center py-4 text-muted-foreground">
              No more posts to load
            </div>
          )}
        </div>
      )}
    </div>
  );
}
