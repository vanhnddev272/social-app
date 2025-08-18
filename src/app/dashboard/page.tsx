"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";

const posts = [
  {
    id: 1,
    user: {
      name: "Alice Johnson",
      avatar: "/avatars/user1.png",
    },
    content: "Just chilling at the beach 🏖️",
    comments: [
      {
        id: 1,
        user: { name: "Bob Lee", avatar: "/avatars/user2.png" },
        text: "Enjoy your time! 🌊",
      },
    ],
  },
];

export default function Dashboard() {
  const [newComment, setNewComment] = useState("");

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      {/* Create Post Box */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-start space-x-4">
            <Avatar>
              <AvatarImage src="/avatars/user1.png" />
              <AvatarFallback>U1</AvatarFallback>
            </Avatar>
            <Textarea placeholder="What's on your mind?" className="flex-1" />
          </div>
          <div className="flex justify-end mt-3">
            <Button>Post</Button>
          </div>
        </CardContent>
      </Card>

      {/* Post Feed */}
      <ScrollArea className="h-[500px] pr-2">
        {posts.map((post) => (
          <Card key={post.id} className="mb-4">
            <CardContent className="p-4">
              <div className="flex items-center mb-2">
                <Avatar className="mr-3">
                  <AvatarImage src={post.user.avatar} />
                  <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{post.user.name}</p>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
              </div>
              <p className="mb-3">{post.content}</p>
              <div className="flex space-x-4 text-sm text-gray-600 mb-2">
                <button>👍 Like</button>
                <button>💬 Comment</button>
              </div>
              {/* Comments */}
              <div className="space-y-2">
                {post.comments.map((comment) => (
                  <div key={comment.id} className="flex items-start space-x-3">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={comment.user.avatar} />
                      <AvatarFallback>{comment.user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2 text-sm">
                      <p className="font-semibold text-sm">
                        {comment.user.name}
                      </p>
                      <p>{comment.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Add new comment */}
              <div className="flex items-start mt-3 space-x-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="/avatars/user1.png" />
                  <AvatarFallback>U1</AvatarFallback>
                </Avatar>
                <Input
                  placeholder="Write a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </ScrollArea>
    </div>
  );
}
