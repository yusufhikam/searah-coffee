"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

const AboutSectionAnimation = () => {
  useGSAP(() => {
    // animation for once play on start render and while entering the target

    const TitleSplit = SplitText.create(".about_home_section_title", {
      type: "words,lines",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about_home_section_wrapper",
        start: "top 80%",
        end: "bottom top",
        toggleActions: "play none none none",
      },
    });

    tl.from(TitleSplit.lines, {
      opacity: 0,
      yPercent: 200,
      duration: 1,
      ease: "power3.inOut",
      stagger: 0.2,
    })
      .from(".about_home_section_desc", {
        opacity: 0,
        yPercent: 200,
        duration: 1.5,
        ease: "power3.inOut",
      })
      .from(
        ".image_attribute_coffee",
        {
          yPercent: -100,
          duration: 1,
          ease: "power3.inOut",
          stagger: 0.2,
        },
        0,
      );
  }, []);

  return null;
};

export default AboutSectionAnimation;
