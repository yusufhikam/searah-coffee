import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AuthGuard from "@/features/auth/helper/AuthGuard";
import AuthInitializerProvider from "@/providers/AuthInitializerProvider";
import "./dashboard.css";
import DashboardBreadcrumb from "@/features/_(dashboard)/_components/DashboardBreadcrumb";
import dynamic from "next/dynamic";

const AppSideBar = dynamic(() =>
  import("@/features/_(dashboard)/_components/Side-bar/AppSideBar").then(
    (mod) => mod.AppSideBar,
  ),
);

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthInitializerProvider>
      <AuthGuard allowedRoles="admin">
        <SidebarProvider>
          <AppSideBar />
          <div className="relative w-full px-5">
            <SidebarTrigger className="absolute top-0 left-0" />
            <DashboardBreadcrumb />
            {children}
          </div>
        </SidebarProvider>
      </AuthGuard>
    </AuthInitializerProvider>
  );
}
