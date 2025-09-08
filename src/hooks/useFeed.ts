import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
  InfiniteData,
} from "@tanstack/react-query";
import {
  getUserFeeds,
  createPost,
  likePost,
  unlikePost,
  deletePost,
} from "@/services/feed";
import { PostType, ApiPostResponse } from "@/types/type";
import { useSession } from "next-auth/react";

// function updateInfiniteDataPosts(
//   data: InfiniteData<ApiPostResponse>,
//   updater: (post: PostType) => PostType | null
// ): InfiniteData<ApiPostResponse> {
//   return {
//     ...data,
//     pages: data.pages.map((page) => ({
//       ...page,
//       posts: page.posts
//         .map((p) => updater(p) ?? p)
//         .filter(Boolean) as PostType[],
//     })),
//   };
// }

export const useFeedPosts = () => {
  return useInfiniteQuery<ApiPostResponse>({
    queryKey: ["feedPosts"],
    queryFn: ({ pageParam }) =>
      getUserFeeds({
        page: pageParam as number,
        limit: 10,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPost,
    onSuccess: (response) => {
      console.log("Create post response:", response);

      // Add the new post to the beginning of the feed
      // Handle different possible response structures
      const newPost = response.data || response.post || response;

      if (!newPost) {
        console.error("No post data found in response:", response);
        return;
      }

      if (!newPost._id) {
        console.error("Post missing _id field:", newPost);
        return;
      }

      queryClient.setQueryData<InfiniteData<ApiPostResponse>>(
        ["feedPosts"],
        (oldData) => {
          if (!oldData) {
            console.log("No existing feed data, creating new structure");
            return {
              pages: [
                {
                  message: "",
                  posts: [newPost],
                  total: 1,
                  page: 1,
                  limit: 10,
                  totalPages: 1,
                },
              ],
              pageParams: [1],
            };
          }

          return {
            ...oldData,
            pages: oldData.pages.map((page, index) => {
              if (index === 0) {
                return {
                  ...page,
                  posts: [newPost, ...page.posts],
                };
              }
              return page;
            }),
          };
        }
      );
    },
    onError: (error) => {
      console.error("Error creating post:", error);
    },
  });
};

export const useLikePost = () => {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: likePost,
    onSuccess: (_, postId) => {
      // Update the post in the feed cache
      queryClient.setQueryData<InfiniteData<ApiPostResponse>>(
        ["feedPosts"],
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              posts: page.posts.map((post: PostType) => {
                if (post._id === postId) {
                  return {
                    ...post,
                    likes: [...post.likes, session?.user?.user?._id],
                  };
                }
                return post;
              }),
            })),
          };
        }
      );
    },
  });
};

export const useUnlikePost = () => {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: unlikePost,
    onSuccess: (_, postId) => {
      // Update the post in the feed cache
      queryClient.setQueryData<InfiniteData<ApiPostResponse>>(
        ["feedPosts"],
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              posts: page.posts.map((post: PostType) => {
                if (post._id === postId) {
                  return {
                    ...post,
                    likes: post.likes.filter(
                      (id: string) => id !== session?.user?.user?._id
                    ),
                  };
                }
                return post;
              }),
            })),
          };
        }
      );
    },
  });
};

export const useDeletePostFromFeed = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePost,
    onSuccess: (_, postId) => {
      // Remove the post from the feed cache
      queryClient.setQueryData<InfiniteData<ApiPostResponse>>(
        ["feedPosts"],
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              posts: page.posts.filter((post: PostType) => post._id !== postId),
            })),
          };
        }
      );
    },
  });
};
