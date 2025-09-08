import {
  useQuery,
  useInfiniteQuery,
  useMutation,
  useQueryClient,
  InfiniteData,
} from "@tanstack/react-query";
import {
  getUserPosts,
  getUserProfileByUsername,
  getCurrentUserProfile,
  uploadAvatar,
} from "@/services/profile";
import { PostType, ApiPostResponse, UserProfile } from "@/types/type";

export const useUserProfileByUsername = (username: string | undefined) => {
  return useQuery<UserProfile>({
    queryKey: ["userProfileUsername", username],
    queryFn: () => getUserProfileByUsername(username!),
    enabled: !!username,
    staleTime: 10 * 60 * 1000,
  });
};

export const useCurrentUserProfile = () => {
  return useQuery<UserProfile>({
    queryKey: ["currentUserProfile"],
    queryFn: getCurrentUserProfile,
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
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });

      queryClient.invalidateQueries({ queryKey: ["feedPosts"] });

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

export const useUploadAvatar = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadAvatar,
    onMutate: async (file) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["currentUserProfile"] });

      // Snapshot previous value
      const previousProfile = queryClient.getQueryData(["currentUserProfile"]);

      // Optimistic update
      const previewUrl = URL.createObjectURL(file);
      queryClient.setQueryData(["currentUserProfile"], (old) => ({
        ...(old as UserProfile),
        avatar: previewUrl,
      }));

      return { previousProfile, previewUrl };
    },
    onSuccess: (data) => {
      // Update all profile queries that might contain the current user
      queryClient.invalidateQueries({ queryKey: ["userProfileUsername"] });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });

      // Update user posts queries that might show the user's avatar
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });

      // Also update any feed queries that might show the user's avatar
      queryClient.invalidateQueries({ queryKey: ["feedPosts"] });
    },
    onError: (err, file, context) => {
      // Rollback optimistic update
      queryClient.setQueryData(
        ["currentUserProfile"],
        context?.previousProfile
      );
      if (context?.previewUrl) {
        URL.revokeObjectURL(context.previewUrl);
      }
    },
  });
};
