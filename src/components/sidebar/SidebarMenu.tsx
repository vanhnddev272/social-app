// components/sidebar/SidebarMenu.tsx
import {
  Home,
  Bell,
  MessageSquare,
  Bookmark,
  List,
  Users,
  UserPlus,
  CreditCard,
  User,
  MoreHorizontal,
} from "lucide-react";
import SidebarMenuItem from "./SidebarMenuItem";

const menuItems = [
  { icon: <Home />, label: "Home", href: "/", active: true },
  { icon: <Bell />, label: "Notifications", href: "/notifications" },
  { icon: <MessageSquare />, label: "Messages", href: "/messages" },
  { icon: <Bookmark />, label: "Bookmarks", href: "/bookmarks" },
  { icon: <List />, label: "Lists", href: "/lists" },
  { icon: <Users />, label: "Groups", href: "/groups" },
  { icon: <UserPlus />, label: "Subscriptions", href: "/subscriptions" },
  { icon: <CreditCard />, label: "Add Card", href: "/billing" },
  { icon: <User />, label: "My Profile", href: "/profile" },
  { icon: <MoreHorizontal />, label: "More", href: "/more" },
];

export default function SidebarMenu() {
  return (
    <div className="flex flex-col gap-2 w-full">
      {menuItems.map((item, index) => (
        <SidebarMenuItem key={index} {...item} />
      ))}
    </div>
  );
}
