"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

type Props = {
  onComplete: () => void;
};

export default function RevealPreloaderAnimation({ onComplete }: Props) {
  useGSAP(() => {
    const tl = gsap.timeline();

    const titleSplit = SplitText.create(".preloader_title", {
      type: "chars,lines,words",
    });

    gsap.set(".preloader_logo_wrapper", {
      opacity: 0,
    });

    titleSplit.chars.forEach((item) => {
      gsap.set(item, { opacity: 0 });
    });

    tl.fromTo(
      ".preloader_logo_wrapper",
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 1,
        ease: "power3.inOut",
      },
    )
      .to(".preloader_logo_wrapper", {
        left: -5,
        translateX: 0,
        duration: 1,
        ease: "expo.inOut",
      })
      .fromTo(
        titleSplit.chars,
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.inOut",
          stagger: 0.05,
        },
      )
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
        duration: 1,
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
          backgroundColor: "white",
          ease: "expo.inOut",
          duration: 1,
          onComplete: () => onComplete(),
        },
        "-=0.5",
      );
  }, []);
  return null;
}
