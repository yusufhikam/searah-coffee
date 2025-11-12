"use client";

import { CategoryType } from "@/types/category.type";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

type AnimationProps = {
  categories: CategoryType[];
};

const CategoriesSectionAnimation = ({ categories }: AnimationProps) => {
  useGSAP(() => {
    if (!categories) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".categories_section_wrapper",
        start: "top 80%",
        end: "bottom top",
        toggleActions: "play none none none",
      },
    });

    // category item link
    const itemLinks = gsap.utils.toArray(
      ".categories_section_item_link",
    ) as HTMLAnchorElement[];

    // animate reveal title
    tl.from(".categories_section_title", {
      yPercent: 100,
      opacity: 0,
      duration: 1,
      ease: "power3.inOut",
    });

    itemLinks.forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none none",
        },
        yPercent: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.inOut",
        delay: i * 0.1,
      });
    });
  }, []);

  return null;
};

export default CategoriesSectionAnimation;
