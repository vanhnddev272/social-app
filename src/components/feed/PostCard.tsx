import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const PostCard = () => {
  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex items-center mb-2">
          <Avatar className="mr-3">
            <AvatarImage src="/avatars/user1.png" />
            <AvatarFallback>U1</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">Alice Johnson</p>
            <p className="text-sm text-gray-500">2 hours ago</p>
          </div>
        </div>
        <p className="mb-2">Just chilling at the beach 🏖️</p>
        <div className="flex space-x-4 text-sm text-gray-600">
          <button>👍 Like</button>
          <button>💬 Comment</button>
        </div>
      </CardContent>
    </Card>
  );
};
