"use client";

import { useState, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserProfile } from "@/types/type";
import {
  Edit,
  MapPin,
  Calendar,
  UserPlus,
  UserCheck,
  Globe,
  Camera,
  Loader2,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { getInitials } from "@/lib/format";
import EditProfileModal from "./EditProfileModal";
import { useUploadAvatar } from "@/hooks/useProfile";
import { toast } from "sonner";

interface ProfileHeaderProps {
  user: UserProfile;
  isOwnProfile?: boolean;
  onProfileUpdate?: (updatedUser: UserProfile) => void;
}

export default function ProfileHeader({
  user,
  isOwnProfile = false,
  onProfileUpdate,
}: ProfileHeaderProps) {
  const { data: session } = useSession();
  const currentUserId = session?.user?.user?._id;
  const isFollowing = user.followers?.includes(currentUserId || "");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadAvatarMutation = useUploadAvatar();

  const handleFollow = () => {
    // TODO: Implement follow functionality
    console.log("Follow user:", user._id);
  };

  const handleUnfollow = () => {
    // TODO: Implement unfollow functionality
    console.log("Unfollow user:", user._id);
  };

  const handleEditProfile = () => {
    setIsEditModalOpen(true);
  };

  const handleProfileUpdate = (updatedUser: UserProfile) => {
    if (onProfileUpdate) {
      onProfileUpdate(updatedUser);
    }
  };

  const handleAvatarClick = () => {
    if (isOwnProfile && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAvatarChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file || !isOwnProfile) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }

    // Show loading notification
    const loadingToast = toast.loading("Uploading avatar...");

    uploadAvatarMutation.mutate(file, {
      onSuccess: (response) => {
        // Update the user profile with new avatar URL
        const updatedUser: UserProfile = {
          ...user,
          avatar: response.avatar,
        };

        if (onProfileUpdate) {
          onProfileUpdate(updatedUser);
        }

        // Dismiss loading and show success notification
        toast.dismiss(loadingToast);
        toast.success("Avatar updated successfully!");

        // Reset file input
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      },
      onError: (error) => {
        console.error("Failed to upload avatar:", error);

        // Dismiss loading and show error notification
        toast.dismiss(loadingToast);
        toast.error("Failed to upload avatar. Please try again.");

        // Reset file input
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      },
    });
  };

  return (
    <>
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div
                className="relative group cursor-pointer"
                onClick={isOwnProfile ? handleAvatarClick : undefined}
              >
                <Avatar
                  className={`w-24 h-24 md:w-32 md:h-32 transition-opacity ${
                    isOwnProfile ? "hover:opacity-80" : ""
                  }`}
                >
                  <AvatarImage
                    src={user.avatar || "/images/default-avatar.png"}
                    alt={user.username || user.email}
                  />
                  <AvatarFallback className="text-lg">
                    {getInitials(user.username || user.email || "User")}
                  </AvatarFallback>
                </Avatar>

                {isOwnProfile && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full opacity-0 group-hover:opacity-50 transition-opacity">
                    {uploadAvatarMutation.isPending ? (
                      <Loader2 className="w-6 h-6 text-white animate-spin" />
                    ) : (
                      <Camera className="w-6 h-6 text-white" />
                    )}
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {user.username || user.email}
                  </h1>
                  {user.username && (
                    <p className="text-muted-foreground mb-2">
                      @{user.username}
                    </p>
                  )}
                  {user.bio && (
                    <p className="text-foreground mb-3 max-w-2xl">{user.bio}</p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                    {user.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{user.location}</span>
                      </div>
                    )}
                    {user.website && (
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        <a
                          href={user.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {user.website}
                        </a>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        Updated {new Date(user.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                {isOwnProfile ? (
                  <Button
                    variant="outline"
                    className="shrink-0"
                    onClick={handleEditProfile}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <Button
                    variant={isFollowing ? "outline" : "default"}
                    className="shrink-0"
                    onClick={isFollowing ? handleUnfollow : handleFollow}
                  >
                    {isFollowing ? (
                      <>
                        <UserCheck className="w-4 h-4 mr-2" />
                        Following
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Follow
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={user}
        onSuccess={handleProfileUpdate}
      />
    </>
  );
}
