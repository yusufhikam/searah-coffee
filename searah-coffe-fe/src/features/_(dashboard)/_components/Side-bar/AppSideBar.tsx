"use client";

import { useSidebar } from "@/components/ui/sidebar";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../../../../../public/images/logo/Logo.png";
import AppSideBarFooter from "./AppSideBarFooter";
import dynamic from "next/dynamic";
import { sidebarLinks } from "../../utils/SidebarLinks";

const Sidebar = dynamic(
  () => import("@/components/ui/sidebar").then((mod) => mod.Sidebar),
  {
    ssr: false,
  },
);

const SidebarContent = dynamic(
  () => import("@/components/ui/sidebar").then((mod) => mod.SidebarContent),
  {
    ssr: false,
  },
);

const SidebarGroup = dynamic(
  () => import("@/components/ui/sidebar").then((mod) => mod.SidebarGroup),
  {
    ssr: false,
  },
);

const SidebarGroupContent = dynamic(
  () =>
    import("@/components/ui/sidebar").then((mod) => mod.SidebarGroupContent),
  {
    ssr: false,
  },
);

const SidebarGroupLabel = dynamic(
  () => import("@/components/ui/sidebar").then((mod) => mod.SidebarGroupLabel),
  {
    ssr: false,
  },
);

const SidebarMenu = dynamic(
  () => import("@/components/ui/sidebar").then((mod) => mod.SidebarMenu),
  {
    ssr: false,
  },
);

const SidebarMenuItem = dynamic(
  () => import("@/components/ui/sidebar").then((mod) => mod.SidebarMenuItem),
  {
    ssr: false,
  },
);

const SidebarMenuButton = dynamic(
  () => import("@/components/ui/sidebar").then((mod) => mod.SidebarMenuButton),
  {
    ssr: false,
  },
);

// Menu items.

export function AppSideBar() {
  const pathname = usePathname();

  const { open: isOpen } = useSidebar();
  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className={`space-x-2 ${isOpen && "mb-2"}`}>
            <Image
              src={Logo}
              alt="logo"
              width={100}
              className="bg-cover bg-center object-cover object-center mix-blend-difference"
            />

            <h2 className="text-xl">Coffee</h2>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarLinks.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={`${pathname === item.url && "bg-searah-cream-500 hover:bg-searah-cream-400 text-white hover:text-black"} hover:bg-searah-cream-400`}
                  >
                    <Link href={item.url} prefetch>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <AppSideBarFooter />
    </Sidebar>
  );
}
