// components/sidebar/SidebarMenuItem.tsx
import { cn } from "@/lib/utils";
import Link from "next/link";

interface SidebarMenuItemProps {
  icon: React.ReactNode;
  label: string;
  href?: string;
  active?: boolean;
}

export default function SidebarMenuItem({
  icon,
  label,
  href = "#",
  active = false,
}: SidebarMenuItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 py-2 rounded-full hover:bg-gray-100 transition-colors",
        active && "font-semibold text-black"
      )}
    >
      <span className="text-xl">{icon}</span>
      <span className="hidden lg:inline text-sm">{label}</span>
    </Link>
  );
}
