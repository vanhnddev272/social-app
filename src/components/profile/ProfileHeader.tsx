"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserProfile } from "@/types/type";
import { Edit, MapPin, Calendar } from "lucide-react";
import Image from "next/image";
import { getInitials } from "@/lib/format";

interface ProfileHeaderProps {
  user: UserProfile;
}

export default function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Avatar Section */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <Avatar className="w-24 h-24 md:w-32 md:h-32">
              <AvatarImage
                src={user.avatar || "/images/default-avatar.png"}
                alt={user.username || user.email}
              />
              <AvatarFallback className="text-lg">
                {getInitials(user.username || user.email)}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* User Info Section */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  {user.username || user.email}
                </h1>
                {user.username && (
                  <p className="text-muted-foreground mb-2">@{user.username}</p>
                )}
                {user.bio && (
                  <p className="text-foreground mb-3 max-w-2xl">{user.bio}</p>
                )}

                {/* Additional Info */}
                <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Location not set</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Updated {new Date(user.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Edit Profile Button */}
              <Button variant="outline" className="shrink-0">
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
