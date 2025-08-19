"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ProfileStats as ProfileStatsType } from "@/types/type";
import { formatNumber } from "@/lib/format";

interface ProfileStatsProps {
  stats: ProfileStatsType;
}

export default function ProfileStats({ stats }: ProfileStatsProps) {
  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="flex justify-around md:justify-center md:gap-20">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold text-foreground">
              {formatNumber(stats.posts)}
            </div>
            <div className="text-sm text-muted-foreground">Posts</div>
          </div>

          <div className="text-center md:text-left">
            <div className="text-2xl font-bold text-foreground">
              {formatNumber(stats.followers)}
            </div>
            <div className="text-sm text-muted-foreground">Followers</div>
          </div>

          <div className="text-center md:text-left">
            <div className="text-2xl font-bold text-foreground">
              {formatNumber(stats.following)}
            </div>
            <div className="text-sm text-muted-foreground">Following</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
