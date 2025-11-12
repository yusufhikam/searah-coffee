"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { usePathname } from "next/navigation";
import React from "react";

type TransitionPageProps = {
  children: React.ReactNode;
};
const PageTransition = ({ children }: TransitionPageProps) => {
  const pathname = usePathname();

  useGSAP(() => {
    // animasi masuk
    gsap.fromTo(
      ".page-transition",
      {
        // opacity: 0,
        clipPath: "inset(30% 10% 0% 10%)", // urutannya atas, kanan, bawah, kiri
        transformOrigin: "center bottom",
        duration: 1.5,
        width: "50dvw",
        backgroundColor: "black",
        // ease: "expo.in",
      },
      {
        // opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        transformOrigin: "center top",
        duration: 1.5,
        ease: "expo.out",
        width: "100dvw",
        backgroundColor: "transparent",
      },
    );

    return () => {
      gsap.to(".page-transition", {
        clipPath: "inset(30% 10% 0% 10%)", // urutannya atas, kanan, bawah, kiri
        transformOrigin: "center bottom",
        duration: 1.5,
        ease: "expo.in",
        width: "50dvw",
        backgroundColor: "black",
      });
    };
  }, [pathname]);
  return (
    <section className="page-transition overflow-hidden">{children}</section>
  );
};

export default PageTransition;
