"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import {
  ProfileStats as ProfileStatsType,
  PostType,
  UserProfile,
} from "@/types/type";
import ProfileHeader from "./ProfileHeader";
import ProfileStats from "./ProfileStats";
import ProfilePosts from "./ProfilePosts";
import { Loader2 } from "lucide-react";
import {
  useUserProfileByUsername,
  useCurrentUserProfile,
  useUserPosts,
  useUpdatePost,
  useDeletePost,
} from "@/hooks/useProfile";
import TypeDeleteLoop from "../common/TypeWriter";

type Props = { username?: string };

export default function ProfileContainer({ username }: Props) {
  const { data: session } = useSession();
  const sessionUserId = session?.user?.user?._id;

  const [userProfile, setUserProfile] = useState<UserProfile | undefined>(
    undefined
  );

  const {
    data: profileByUsername,
    isLoading: profileByUsernameLoading,
    error: profileByUsernameError,
  } = useUserProfileByUsername(username);

  const {
    data: currentUserProfileData,
    isLoading: currentUserProfileLoading,
    error: currentUserProfileError,
  } = useCurrentUserProfile();

  // Update local state when profile data changes
  useEffect(() => {
    if (username && profileByUsername) {
      setUserProfile(profileByUsername);
    } else if (!username && currentUserProfileData) {
      setUserProfile(currentUserProfileData);
    }
  }, [profileByUsername, currentUserProfileData, username]);

  const currentUserProfile: UserProfile | undefined = userProfile;

  const selectedUserId = username ? profileByUsername?._id : sessionUserId;

  const {
    data: postsData,
    isLoading: postsLoading,
    error: postsError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useUserPosts(selectedUserId);

  const updatePostMutation = useUpdatePost();
  const deletePostMutation = useDeletePost();

  // Flatten posts from all pages
  const posts =
    postsData?.pages.flatMap((page) => (page as { posts: PostType[] }).posts) ||
    [];

  const mockStats: ProfileStatsType = {
    posts: 42,
    followers: 1234,
    following: 567,
  };

  const handlePostUpdate = (postId: string, updatedPost: Partial<PostType>) => {
    updatePostMutation.mutate({ postId, updatedPost });
  };

  const handlePostDelete = (postId: string) => {
    deletePostMutation.mutate(postId);
  };

  const handleProfileUpdate = (updatedUser: UserProfile) => {
    setUserProfile(updatedUser);
  };

  // If viewing by username, allow viewing without session; otherwise require session
  if (!username && !session) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-muted-foreground">
            Please sign in to view your profile.
          </p>
        </div>
      </div>
    );
  }

  const isProfileLoading = username
    ? profileByUsernameLoading
    : currentUserProfileLoading;
  const profileError = username
    ? profileByUsernameError
    : currentUserProfileError;

  if (isProfileLoading || postsLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center py-8">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </div>
    );
  }

  if (profileError || postsError) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-8">
          <p className="text-red-500 mb-4">
            Failed to load profile data. Please try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {currentUserProfile && (
        <ProfileHeader
          user={currentUserProfile}
          isOwnProfile={!username || currentUserProfile._id === sessionUserId}
          onProfileUpdate={handleProfileUpdate}
        />
      )}
      {/* <div className="grid place-items-center bg-white py-2">
        <TypeDeleteLoop
          words={["Accelerating", "Building", "Scaling"]}
          className="text-6xl md:text-8xl font-extrabold tracking-tight"
          caret="#16b7ff"
          gradient={["#0a54ff", "#20d2ff"]}
        />
      </div> */}
      <ProfileStats stats={mockStats} />
      <ProfilePosts
        posts={posts}
        onUpdate={handlePostUpdate}
        onDelete={handlePostDelete}
      />

      {hasNextPage && (
        <div className="text-center py-4">
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50"
          >
            {isFetchingNextPage ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin inline" />
                Loading...
              </>
            ) : (
              "Load More Posts"
            )}
          </button>
        </div>
      )}
    </div>
  );
}
