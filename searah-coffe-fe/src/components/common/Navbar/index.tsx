"use client";

import SearchBar from "@/components/SearchBar";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NavbarMenus = dynamic(() => import("./NavbarMenus/index"), {
  ssr: false,
});

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const isMobile = useIsMobile();
  const isMenuPage = "/menus" === pathname;

  useEffect(() => {
    if (!isMenuPage || isMobile) return;
    const ctx = gsap.context(() => {
      gsap.set(".search-bar", {
        width: "40px",
      });

      gsap.fromTo(
        ".search-bar",
        {
          xPercent: 100,
          opacity: 0,
        },
        {
          xPercent: 0,
          opacity: 1,
          ease: "expo.inOut",
          duration: 0.5,
          delay: 0.5,
        },
      );
    });

    return () => ctx.revert();
  }, [isMenuPage, isMobile]);

  if (pathname === "/auth/login" || pathname === "/auth/register") return null;

  return (
    <nav
      className={cn(
        "relative z-10 flex w-full items-center justify-between bg-white px-5 py-2.5",
        isMenuPage && "fixed bg-white/20 backdrop-blur-sm",
      )}
    >
      <div className="logo">
        <Link href={"/"}>
          <Image
            src={"/images/logo/Logo.png"}
            alt="logo"
            className={cn(
              "h-10 w-32 bg-cover object-cover invert transition-opacity delay-100 duration-300",
              isOpen ? "opacity-0" : "opacity-100",
              isMenuPage && "invert-0",
            )}
            width={100}
            height={100}
          />
        </Link>
      </div>

      <div className="nav-menu">
        <SearchBar
          placeholder={isExpanded ? "Search Something" : ""}
          className={cn(
            "search-bar absolute -top-[10px] right-15 h-10 rounded-full bg-white ring transition-all duration-300",
            isExpanded ? "ring-searah-cream-500" : "ring-black",
            isMenuPage
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0",
            isMobile ? "hidden" : "block",
          )}
          callbacks={() => {
            animateSearchBar(isExpanded);
            setIsExpanded(!isExpanded);
          }}
        />
        <NavbarMenus isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>
    </nav>
  );
}

const animateSearchBar = (isExpanded: boolean) => {
  const isMobile = window.innerWidth < 768;
  if (isMobile) return;

  const tl = gsap.timeline();

  // closing search bar
  if (!isExpanded) {
    return tl.fromTo(
      ".search-bar",
      {
        width: "40px",
      },
      {
        width: isMobile ? "100px" : "250px",
        duration: 0.5,
        ease: "expo.inOut",
      },
    );
  }

  // opening search bar
  return tl.fromTo(
    ".search-bar",
    {
      width: isMobile ? "100px" : "250px",
    },
    {
      width: "40px",
      duration: 0.5,
      ease: "expo.inOut",
    },
  );
};
