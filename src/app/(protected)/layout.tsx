import RightSidebar from "@/components/layout/RightSideBar";
import Sidebar from "@/components/layout/SideBar";
import TopBar from "@/components/layout/TopBar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <TopBar />
      <div className="relative flex min-h-screen">
        <Sidebar />
        <main className="flex-1 mx-auto px-10 pt-8">{children}</main>
        <RightSidebar />
      </div>
    </div>
  );
}
