"use client";

import { SignatureDrinksType } from "@/types/product.type";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { getNumberOfItem } from "../_components/SignatureDrinksSection/CardSignatureDrink";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/all";

type Props = {
  signatures: SignatureDrinksType[];
};

const SignatureDrinksSectionAnimation = ({ signatures }: Props) => {
  useEffect(() => {
    if (signatures.length) {
      const data = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 300);

      return () => {
        clearTimeout(data);
      };
    }
  }, [signatures]);

  useGSAP(() => {
    if (!signatures.length) return;
    // timeline only for first render
    // when the target component is triggered by scroll trigger
    const revealTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".signature_section_wrapper",
        start: "top 80%",
        end: "bottom top",
        toggleActions: "play none none none",
      },
    });

    const cardItems = gsap.utils.toArray(
      ".card_signature_drink_item",
    ) as HTMLDivElement[];

    // const mm = gsap.matchMedia();

    // animate arrow logo loop
    revealTl
      .fromTo(
        ".arrow_logo_loop_img",
        {
          opacity: 0,
          xPercent: -100,
        },
        {
          opacity: 1,
          xPercent: 0,
          duration: 1,
          ease: "power3.inOut",
        },
      )
      // animate signature section title
      .fromTo(
        ".signature_section_title",
        {
          opacity: 0,
          yPercent: 100,
        },
        {
          opacity: 1,
          yPercent: 0,
          duration: 1,
          ease: "back.in",
          stagger: 0.5,
        },
      )

      // animate card items of 3 signature drinks
      .fromTo(
        cardItems,
        {
          opacity: 0,
          yPercent: 100,
        },
        {
          opacity: 1,
          yPercent: 0,
          duration: 1,
          ease: "back",
          stagger: 0.2,
          onComplete: () => {
            // set style for each card after the animation complete
            cardItems.forEach((item, i) => {
              const { transform } = getNumberOfItem(i, cardItems.length);

              gsap.to(item, {
                duration: 1,
                ease: "back",
                transform: transform,
              });
            });
          },
        },
      );

    // animate button lihat semua menu
    gsap.fromTo(
      ".signature_section_button",
      {
        yPercent: -100,
      },
      {
        scrollTrigger: {
          trigger: ".card_signature_drink_wrapper",
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none none",
        },
        yPercent: 0,
        // opacity: 0,
        ease: "back.in",
        duration: 1.5,
      },
    );
  }, [signatures]);
  return null;
};

export default SignatureDrinksSectionAnimation;
