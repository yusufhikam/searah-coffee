import { cn, navLinks } from "@/lib/utils";
import Image from "next/image";

import { NavbarMenusAnimation } from "../_animations/navbar-animations";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import EqualBarIcon from "../EqualBarIcon";
import NavbarMenuCopyright from "./NavbarMenuCopyright";
import ArrowLogo from "../../../../../public/images/logo/Logo_arrow.png";
type Props = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const NavbarMenus = ({ isOpen, setIsOpen }: Props) => {
  const router = useRouter();

  const handleMovePage = useCallback(
    (href: string) => {
      setIsOpen(false);

      const timer = setTimeout(() => {
        router.push(href);
      }, 1350);

      return () => clearTimeout(timer);
    },
    [router, setIsOpen],
  );

  return (
    <>
      <section
        style={{ clipPath: "circle(1.3rem)" }}
        className={cn(
          "navbar_menus_wrapper absolute z-10 flex flex-col items-start justify-between overflow-hidden bg-zinc-950 text-white",
        )}
      >
        {/* HAMBURGER BUTTON */}
        <EqualBarIcon setIsOpen={setIsOpen} isOpen={isOpen} />

        <section className="flex h-full w-full items-start">
          <section className="font-zalandoSansExpanded flex flex-2 shrink-0 flex-col items-start justify-between gap-8">
            {/* LOGO */}
            <div
              className={cn(
                "w-full border-b px-5 py-1 transition-opacity duration-500",
                isOpen ? "opacity-100" : "opacity-0",
              )}
            >
              <Image
                src={"/images/logo/Logo.png"}
                alt="logo"
                width={500}
                height={500}
                className={cn(
                  "w-32 transition-opacity delay-1000",
                  isOpen ? "opacity-100" : "opacity-0",
                )}
              />
            </div>

            {navLinks.map((link, index) => (
              <Button
                type="button"
                variant={"ghost"}
                onClick={() => handleMovePage(link.href)}
                key={index}
                className="hover:text-searah-cream-500 navbar_menus_link mx-5 flex cursor-pointer items-center gap-5 text-4xl font-black text-white uppercase hover:bg-transparent sm:text-7xl"
              >
                {link.name}{" "}
                <span>
                  <Image src={ArrowLogo} alt="arrowIcon" className="w-8" />
                </span>
              </Button>
            ))}
          </section>

          {/* RIGHT BANNER */}
          <div
            className={cn(
              "relative hidden h-full flex-1 border-b border-l ps-5 pb-5 transition-opacity duration-500 sm:block",
              isOpen ? "opacity-100" : "opacity-0",
            )}
          >
            <Image
              src={"/images/CHAWIS_15.webp"}
              alt="navbar menu banner"
              width={500}
              height={500}
              className="m-auto aspect-[4/5] h-full object-cover"
            />
            <Image
              src={ArrowLogo}
              alt="navbar menu banner"
              className="absolute bottom-5 size-20 rotate-180"
            />
          </div>
        </section>

        <NavbarMenuCopyright isOpen={isOpen} />
      </section>

      <NavbarMenusAnimation isOpen={isOpen} />
    </>
  );
};

export default NavbarMenus;
