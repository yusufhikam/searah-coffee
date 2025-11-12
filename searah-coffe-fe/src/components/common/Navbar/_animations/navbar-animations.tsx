import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/all";
import { useLenis } from "lenis/react";

type NavbarMenusAnimationsProps = {
  isOpen: boolean;
};

export const NavbarMenusAnimation = ({
  isOpen,
}: NavbarMenusAnimationsProps) => {
  const lenis = useLenis();
  useGSAP(() => {
    const smoother = ScrollSmoother.get();
    const tl = gsap.timeline();

    if (isOpen) {
      // smoother?.paused(true);
      lenis?.stop();

      tl.to(".navbar_menus_wrapper", {
        top: 0,
        right: 0,
        height: "100dvh",
        width: "100dvw",
        clipPath: "circle(100rem)",
        duration: 1,
        ease: "power3.inOut",
      }).to(".navbar_menus_link", {
        opacity: 1,
        filter: "blur(0px)",
        ease: "power3.inOut",
        duration: 0.6,
        stagger: 0.2,
      });
    } else {
      tl.to(".navbar_menus_link", {
        opacity: 0,
        filter: "blur(10px)",
        ease: "power3.inOut",
        duration: 0.6,
        stagger: 0.2,
      }).to(
        ".navbar_menus_wrapper",
        {
          top: 5,
          right: 5,
          height: "3rem",
          width: "3rem",
          clipPath: "circle(1.3rem)",
          duration: 1,
          ease: "power3.inOut",
        },
        "-=0.2",
      );

      // smoother?.paused(false);
      lenis?.start();
    }
  }, [isOpen]);

  return null;
};
