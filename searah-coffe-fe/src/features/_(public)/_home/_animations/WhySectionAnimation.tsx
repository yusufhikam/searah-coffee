"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { useEffect } from "react";

type MatchMediaConditions = {
  isMobile: boolean;
  isLaptop: boolean;
};

export default function WhySectionAnimation() {
  useEffect(() => {
    const resize = () => {
      if (window.innerWidth < 1024) {
        const time = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 200);
        return () => clearTimeout(time);
      }
    };

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  useGSAP(() => {
    const wrapper = document.querySelector(
      ".why_section_quote_wrapper",
    ) as HTMLDivElement;

    if (!wrapper) return;

    // timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".why_section_wrapper",
        start: "top 80%",
        end: "bottom top",
        toggleActions: "play none none none",
      },
    });

    const itemsCard = gsap.utils.toArray(
      ".why_section_item_card",
    ) as HTMLDivElement[];

    // animate title
    tl.from(".why_section_title", {
      yPercent: 100,
      opacity: 0,
      duration: 1,
      ease: "power3.inOut",
    })
      // animate subtitle
      .from(".why_section_subtitle", {
        yPercent: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.inOut",
      })
      .addLabel("cards");

    // animate for each card item
    itemsCard.forEach((item, i) => {
      // const initPosition = i % 2 === 0 ? -100 : 100;

      tl.fromTo(
        item,
        {
          xPercent: -100,
          opacity: 0,
        },
        {
          xPercent: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power2.in",
        },
        `cards-=${i * 0.2}`,
      );
    });

    // animate quote section
    const quote = document.querySelector(
      ".why_section_quote",
    ) as HTMLHeadingElement;

    animateQuoteSplitText(quote);

    const mm = gsap.matchMedia();

    mm.add(
      {
        isLaptop: "(min-width: 768px)",
      },
      (context) => {
        const { isLaptop } = context.conditions as MatchMediaConditions;

        if (isLaptop) {
          gsap.to(quote, {
            scrollTrigger: {
              trigger: ".why_section_quote_wrapper",
              start: "top 5%",
              end: () => "bottom +=" + quote.offsetHeight,
              scrub: true,
              pin: quote,
              anticipatePin: 1,
            },
            ease: "none",
          });
        }
      },
    );
  }, []);

  return null;
}

const animateQuoteSplitText = (quote: HTMLHeadElement) => {
  SplitText.create(quote, {
    type: "lines",

    autoSplit: true,
    onSplit: (self) => {
      return gsap.fromTo(
        self.lines,
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "expo.inOut",
          scrollTrigger: {
            trigger: ".why_section_quote_wrapper",
            start: "top 80%",
            end: "bottom top",
            toggleActions: "play none none none",
          },
        },
      );
    },
  });
};
