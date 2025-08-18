"use client";

import { CheckCheck, Search } from "lucide-react";
import Image from "next/image";
import { Card, CardContent } from "../ui/card";

const suggestions = [
  {
    name: "Jesica Alba",
    username: "@Jesicaalba",
    image:
      "https://res.cloudinary.com/dnm8ppni7/image/upload/v1752578988/social/posts/gu3tzc2s4d3bfgjeutet.jpg",
  },
  {
    name: "Jesica Alba",
    username: "@Jesicaalba",
    image:
      "https://res.cloudinary.com/dnm8ppni7/image/upload/v1752578988/social/posts/gu3tzc2s4d3bfgjeutet.jpg",
  },
  {
    name: "Jesica Alba",
    username: "@Jesicaalba",
    image:
      "https://res.cloudinary.com/dnm8ppni7/image/upload/v1752578988/social/posts/gu3tzc2s4d3bfgjeutet.jpg",
  },
];

export default function RightSidebar() {
  return (
    <aside className="w-[320px] sticky top-[84px] h-[calc(100vh_-_84px)] px-4 py-6 overflow-y-auto border-l border-border hidden lg:block">
      {/* Search */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search"
          className="w-full rounded-xl bg-gray-100 pl-10 pr-4 py-2 text-sm outline-none"
        />
        <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
      </div>

      {/* Suggestions */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-700">Suggestions</h3>
        <button className="text-xs text-blue-500 hover:underline">
          See All
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {suggestions.map((user, idx) => (
          <Card key={idx} className="p-0 overflow-hidden">
            <CardContent className="relative p-0">
              <Image
                src={user.image}
                alt={user.name}
                width={320}
                height={120}
                className="h-32 w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 text-white drop-shadow-md">
                <Image
                  src={user.image}
                  alt={user.name}
                  width={320}
                  height={120}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <p className="flex items-center gap-1 text-sm font-semibold">
                  {user.name}
                  <CheckCheck className="w-4 h-4 text-blue-500" />
                </p>
                <p className="text-xs">{user.username}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </aside>
  );
}
