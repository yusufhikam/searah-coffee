"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

// type MatchMediaConditions = {
//   isMobile: boolean;
//   isLaptop: boolean;
// };

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  rooms: any;
};

const CozyAnimation = ({ rooms }: Props) => {
  useGSAP(() => {
    if (!rooms) return;

    const cardItems = gsap.utils.toArray(".card_cozy_item") as HTMLElement[];

    // animate each card
    animateCard(cardItems);

    // reveal timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".cozy_section_wrapper",
        start: "top 80%",
        end: "bottom top",
        toggleActions: "play none none none",
      },
    });

    // animate reveal section title
    tl.from(".cozy_section_title", {
      yPercent: 200,
      opacity: 0,
      duration: 1.5,
      stagger: 0.2,
      ease: "power3.inOut",
    })
      .from(".cozy-hr-1", {
        xPercent: 100,
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
      })
      .from(cardItems, {
        yPercent: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.inOut",
        // stagger: 0.2,
      });
  }, [rooms]);

  return null;
};

const animateCard = (cardItems: HTMLElement[]) => {
  cardItems.forEach((item, i) => {
    const lastIndex = cardItems.length - 1;

    const image = item.querySelector(".cozy_room_image");

    const itemName = item.querySelector(".cozy_room_name");

    const triggerEnd = i === lastIndex ? "bottom center" : "bottom top";

    // timeline for each card
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: "center center",
        end: triggerEnd,
        pin: true,
        pinType: "transform",
        scrub: true,
        pinSpacing: false,
        anticipatePin: 1,
      },
    });

    tl.fromTo(
      // animate the image of the card
      image,
      {
        height: i === lastIndex ? "300px" : "400px",
      },
      {
        height: i === lastIndex ? "400px" : "300px",
        delay: 0.5,
        duration: 1.5,
        ease: "none",
      },
      0, // start the animation from the beginning
    )
      //   animate the each of the card
      .to(
        item,
        {
          scale: i === lastIndex ? 1 : 0.5,
          opacity: i === lastIndex ? 1 : 0.5,
          filter: i === lastIndex ? "none" : "blur(5px)",
          duration: 1.5,
          ease: "none",
        },
        1,
      )
      // animate the translate Y of item name to 500 px except the last item
      .to(
        itemName,
        {
          yPercent: i === lastIndex ? 0 : 500,
          duration: 1,
          ease: "none",
        },
        0,
      );
  });
};

export default CozyAnimation;
