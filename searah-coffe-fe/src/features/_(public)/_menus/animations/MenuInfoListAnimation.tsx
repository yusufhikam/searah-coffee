"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function MenuInfoListAnimation() {
  useGSAP(() => {
    gsap.to("nav", {
      yPercent: -100,
      duration: 0.5,
      //   delay: 1.5,
      ease: "expo",
      scrollTrigger: {
        trigger: ".menu_info_section_wrapper",
        start: "top bottom",
        end: "bottom 20%",
        scrub: 2,
      },
    });
  }, []);
  return null;
}
