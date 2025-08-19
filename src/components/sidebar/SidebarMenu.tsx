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
import { ReactElement } from "react";
import { useSession } from "next-auth/react";
import SidebarMenuItem from "./SidebarMenuItem";

interface MenuItem {
  readonly icon: ReactElement;
  readonly label: string;
  readonly href: string;
  readonly active: boolean;
}

const createMenuItems = (username?: string): readonly MenuItem[] => [
  { icon: <Home />, label: "Home", href: "/", active: true },
  {
    icon: <Bell />,
    label: "Notifications",
    href: "/notifications",
    active: false,
  },
  {
    icon: <MessageSquare />,
    label: "Messages",
    href: "/messages",
    active: false,
  },
  { icon: <Bookmark />, label: "Bookmarks", href: "/bookmarks", active: false },
  { icon: <List />, label: "Lists", href: "/lists", active: false },
  { icon: <Users />, label: "Groups", href: "/groups", active: false },
  {
    icon: <UserPlus />,
    label: "Subscriptions",
    href: "/subscriptions",
    active: false,
  },
  { icon: <CreditCard />, label: "Add Card", href: "/billing", active: false },
  {
    icon: <User />,
    label: "My Profile",
    href: `/${username || ""}`,
    active: false,
  },
  { icon: <MoreHorizontal />, label: "More", href: "/more", active: false },
];

const renderMenuItem = (item: MenuItem, index: number): ReactElement => (
  <SidebarMenuItem
    key={`${item.label}-${index}`}
    icon={item.icon}
    label={item.label}
    href={item.href}
    active={item.active}
  />
);

const SidebarMenu = (): ReactElement => {
  const { data: session } = useSession();
  const username = session?.user?.user?.username;
  const menuItems = createMenuItems(username);

  return (
    <div className="flex flex-col gap-2 w-full">
      {menuItems.map(renderMenuItem)}
    </div>
  );
};

export default SidebarMenu;
