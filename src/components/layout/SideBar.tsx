"use client";

import { useSession, signOut } from "next-auth/react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import SidebarMenu from "../sidebar/SidebarMenu";
import Link from "next/link";
import { useCurrentUserProfile } from "@/hooks/useProfile";

export default function Sidebar() {
  const { data: session } = useSession();
  const { data: currentUser, isLoading: userLoading } = useCurrentUserProfile();

  const SidebarContent = () => (
    <div className="sticky top-[84px] w-72 h-[calc(100vh_-_84px)] self-start border-r border-border px-8 py-6 flex flex-col justify-between items-center">
      <div>
        {currentUser && (
          <Link href={`/${currentUser.username}`}>
            <div className="flex items-center gap-3 mb-6">
              <Image
                src={currentUser.avatar ?? "/images/default-avatar.png"}
                alt="avatar"
                width={40}
                height={40}
                className="w-10 h-10 object-cover rounded-full"
              />
              <div>
                <p className="text-sm font-medium text-text">
                  {currentUser.username ?? currentUser.email}
                </p>
                <p className="text-xs text-text-light">{currentUser.email}</p>
              </div>
            </div>
          </Link>
        )}
        <SidebarMenu />
      </div>

      <Button
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="text-sm hover:underline"
      >
        Sign out
      </Button>
    </div>
  );

  return (
    <>
      <div className="hidden md:block">
        <SidebarContent />
      </div>

      <div className="md:hidden fixed top-4 left-4 z-50">
        <Sheet>
          <SheetTrigger>
            <Menu className="h-6 w-6 text-primary" />
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
