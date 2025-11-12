"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

export default function HeroAnimation() {
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      ".hero_section_wrapper",
      {
        yPercent: 100,
      },
      {
        yPercent: 0,
        ease: "power3.inOut",
        duration: 1.5,
      },
    );

    SplitText.create(".hero_section_title", {
      type: "words",
      mask: "words",
      autoSplit: true,

      onSplit: (self) => {
        tl.fromTo(
          self.words,
          {
            yPercent: 100,
            opacity: 0,
            filter: "blur(10px)",
          },
          {
            yPercent: 0,
            opacity: 1,
            filter: "blur(0px)",
            ease: "power3.inOut",
            duration: 1.5,
            stagger: 0.2,
          },
          1,
        );
      },
    });

    tl.from(
      ".hero_section_line",
      {
        width: 0,
        ease: "power3.inOut",
        duration: 1,
      },
      "<",
    ).from(
      ".hero_section_subtitle",
      {
        yPercent: 100,
        opacity: 0,
        ease: "power3.inOut",
        duration: 1,
        stagger: 0.2,
      },
      "-=0.5",
    );
  }, []);

  return null;
}
