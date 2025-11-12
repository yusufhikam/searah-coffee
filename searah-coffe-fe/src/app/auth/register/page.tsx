"use client";

import Image from "next/image";
import React from "react";
import ArrowLogo from "../../../../public/images/logo/Logo_arrow.png";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import useIsFontReady from "@/hooks/useIsFontReady";

const Preloader = () => {
  const isFontReady = useIsFontReady();
  useGSAP(() => {
    if (!isFontReady) return;

    const titleSplit = SplitText.create(".preloader_title", {
      type: "chars,lines,words",
    });

    const tl = gsap.timeline();

    gsap.set(".preloader_logo_wrapper", {
      opacity: 0,
    });

    tl.fromTo(
      ".preloader_logo_wrapper",
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 1.5,
        ease: "sine.inOut",
      },
    )
      .to(".preloader_logo_wrapper", {
        left: -5,
        translateX: 0,
        duration: 1,
        ease: "expo.inOut",
      })
      .from(titleSplit.chars, {
        yPercent: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.inOut",
        stagger: 0.05,
      })
      .to(titleSplit.lines, {
        xPercent: -100,
        opacity: 0,
        duration: 1,
        ease: "expo.inOut",
      })
      .to(".preloader_logo_wrapper", {
        left: "50%",
        translateX: "-50%",
        ease: "expo.inOut",
        duration: 1.5,
      })
      .to(".preloader_logo", {
        opacity: 0,
        duration: 1,
        scale: 0,
        ease: "expo.inOut",
      })
      .to(
        ".preloader_logo_wrapper",
        {
          height: "100dvh",
          width: "100dvw",
          // clipPath: "circle(100rem)",
          ease: "expo.inOut",
          duration: 1,
        },
        "-=0.5",
      );
  }, []);
  return (
    <section className="bg-searah-cream-500 preloader_wrapper fixed z-10 flex h-dvh w-full items-center justify-center gap-4 overflow-hidden">
      <div
        style={{
          clipPath: "inset(40% 45% 40% 45%)", // urutannya atas, kanan, bawah, kiri
          scale: 0,
          opacity: 0,
        }}
        className="reveal_bg absolute inset-0 z-[3] bg-white"
      />

      <div className="logo_wrapper relative flex h-1/2 w-full items-center justify-end sm:w-3/5">
        <div
          //   style={{ opacity: 0 }}
          className="preloader_logo_wrapper bg-searah-cream-600 absolute left-1/2 z-[2] -translate-x-1/2"
        >
          <Image
            src={ArrowLogo}
            alt="logo"
            priority
            className="preloader_logo p-5"
          />
        </div>

        <div className="w-2/3 overflow-hidden sm:w-auto">
          <h2
            // style={{ opacity: 0 }}
            className="font-chatime preloader_title ms-5 text-5xl text-white md:text-7xl lg:text-8xl"
          >
            <span className="text-7xl sm:text-9xl">S</span>earah{" "}
            <span className="font-poppins font-semibold">Coffee</span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Preloader;
