import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { logout } from "@/features/auth/login/slices/authSlice";
import authApi from "@/features/auth/models/authApi";
import { useAuth } from "@/hooks/useAuth";
import { useAppDispatch } from "@/stores/storeHooks";
import { ChevronUp, LogOutIcon, UserCircle2 } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react";

const DropdownMenu = dynamic(
  () => import("@/components/ui/dropdown-menu").then((mod) => mod.DropdownMenu),
  {
    ssr: false,
  },
);
const DropdownMenuTrigger = dynamic(
  () =>
    import("@/components/ui/dropdown-menu").then(
      (mod) => mod.DropdownMenuTrigger,
    ),
  {
    ssr: false,
  },
);
const DropdownMenuContent = dynamic(
  () =>
    import("@/components/ui/dropdown-menu").then(
      (mod) => mod.DropdownMenuContent,
    ),
  {
    ssr: false,
  },
);
const DropdownMenuItem = dynamic(
  () =>
    import("@/components/ui/dropdown-menu").then((mod) => mod.DropdownMenuItem),
  {
    ssr: false,
  },
);

export default function AppSideBarFooter() {
  const { user } = useAuth();
  const dispatch = useAppDispatch();

  const { isMobile } = useSidebar();

  const handleLogout = async () => {
    await authApi.logout();
    dispatch(logout());
  };
  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              asChild
              className="data-[state=open]:bg-searah-cream-500 border data-[state=open]:text-white"
            >
              <SidebarMenuButton
                className={`flex items-center justify-between`}
              >
                <div className="flex items-center gap-2">
                  <UserCircle2 size={20} />
                  {user && <p>{user.email}</p>}
                </div>
                <ChevronUp />
              </SidebarMenuButton>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              side={isMobile ? "top" : "right"}
              className="w-56"
            >
              <DropdownMenuItem className="flex items-center">
                <UserCircle2 className="size-7" />
                <div className="">
                  {user && <p>{user.name.toUpperCase()}</p>}
                  {user && <p>{user.email}</p>}
                </div>
              </DropdownMenuItem>
              <hr />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOutIcon />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
}
