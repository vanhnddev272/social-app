import {
  useQuery,
  useInfiniteQuery,
  useMutation,
  useQueryClient,
  InfiniteData,
} from "@tanstack/react-query";
import { getUserPosts, getUserProfileByUsername } from "@/services/profile";
import { PostType, ApiPostResponse, UserProfile } from "@/types/type";

export const useUserProfileByUsername = (username: string | undefined) => {
  return useQuery<UserProfile>({
    queryKey: ["userProfileUsername", username],
    queryFn: () => getUserProfileByUsername(username!),
    enabled: !!username,
    staleTime: 10 * 60 * 1000,
  });
};

export const useUserPosts = (userId: string | undefined) => {
  return useInfiniteQuery<ApiPostResponse>({
    queryKey: ["userPosts", userId],
    queryFn: ({ pageParam }) =>
      getUserPosts({
        userId: userId!,
        page: pageParam as number,
        limit: 10,
      }),
    enabled: !!userId,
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

export const useUpdatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      postId,
      updatedPost,
    }: {
      postId: string;
      updatedPost: Partial<PostType>;
    }) => {
      return { postId, updatedPost };
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData<InfiniteData<ApiPostResponse>>(
        ["userPosts"],
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              posts: page.posts.map((post: PostType) =>
                post._id === variables.postId
                  ? { ...post, ...variables.updatedPost }
                  : post
              ),
            })),
          };
        }
      );
    },
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) => {
      return postId;
    },
    onSuccess: (postId) => {
      queryClient.setQueryData<InfiniteData<ApiPostResponse>>(
        ["userPosts"],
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
