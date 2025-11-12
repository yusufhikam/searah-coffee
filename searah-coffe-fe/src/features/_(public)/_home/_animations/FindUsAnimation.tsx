"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText, ScrollTrigger } from "gsap/all";

const FindUsAnimation = () => {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".find_us_section_wrapper",
        start: "top 80%",
        end: "bottom top",
        toggleActions: "play none none none",
      },
    });

    // animate title
    tl.fromTo(
      ".find_us_section_title",
      {
        opacity: 0,
        yPercent: 100,
      },
      {
        opacity: 1,
        yPercent: 0,
        duration: 1,
        ease: "power2.out",
        stagger: 0.2,
      },
    )
      // animate address and operational info
      .from(".find_us_section_address_map", {
        opacity: 0,
        xPercent: -100,
        duration: 1,
        ease: "power2.out",
      })
      .from(".find_us_section_info", {
        opacity: 0,
        xPercent: -100,
        duration: 1,
        ease: "power2.out",
        stagger: 0.2,
      });

    //   animate tips and quote
    SplitText.create(".find_us_section_quote", {
      type: "words,lines",
      mask: "words",
      autoSplit: true,
      onSplit: (self) => {
        // animate quote words
        gsap.from(self.lines, {
          scrollTrigger: {
            trigger: ".find_us_section_quote",
            start: "top 80%",
            end: "bottom top",
            toggleActions: "play none none none",
          },
          duration: 1,
          yPercent: 100,
          opacity: 0,
          stagger: 0.1,
          ease: "expo.out",
        });
      },
    });

    // animate tips
    gsap.from(".find_us_section_tips", {
      scrollTrigger: {
        trigger: ".find_us_section_tips",
        start: "top 80%",
        end: "bottom top",
        toggleActions: "play none none none",
      },
      duration: 1,
      xPercent: 100,
      opacity: 0,
      ease: "power2.out",
    });

    // animate gallery images
    animateTiltImage();

    // animate closing section
    animateClosingSection();
  }, []);

  return null;
};

// animate gallery tilt images function
const animateTiltImage = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".find_us_section_tilt_image",
      start: "top 80%",
      end: "bottom top",
      toggleActions: "play none none none",
    },
  });

  // reveal animation on first load
  tl.from(".find_us_section_tilt_image", {
    yPercent: 100,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
    stagger: 0.2,
    onComplete: () => {
      gsap.set(".find_us_section_tilt_image", { clearProps: "transform" });
      initParallaxOnScroll();
    },
  });

  //   parallax effect when scrolling
  function initParallaxOnScroll() {
    gsap.utils.toArray(".find_us_section_tilt_image").forEach((item) => {
      gsap.to(item as HTMLDivElement, {
        scrollTrigger: {
          trigger: item as HTMLDivElement,
          start: "bottom bottom",
          end: "bottom top",
          scrub: true,
        },
        // random up (-) and down movement
        yPercent: gsap.utils.random(-20, 20),
        ease: "none",
      });
    });

    // apply skew based on scroll velocity and return to 0 when scroll stops
    // Uses a proxy + gsap.quickSetter to avoid creating many DOM writes.
    const items = gsap.utils.toArray(
      ".find_us_section_tilt_image",
    ) as HTMLElement[];
    const clamp = gsap.utils.clamp(-20, 20);

    items.forEach((item) => {
      const proxy = { skew: 0 };
      const setSkew = gsap.quickSetter(item, "skewY", "deg");

      // create a ScrollTrigger that monitors global scroll velocity
      // and animates the proxy.skew back to 0 when scrolling stops.
      ScrollTrigger.create({
        trigger: item,
        start: 0,
        end: "max",
        onUpdate(self) {
          // getVelocity() gives the scroll velocity (px per second)
          // divide to reduce the raw value into a reasonable skew range
          const getVelocity = self.getVelocity;
          const velocity = getVelocity ? getVelocity() : 0;
          const skew = clamp(velocity / -100);

          // only set a new skew if it's larger than the current one to avoid
          // spamming tweens; then tween the proxy back to 0.
          if (Math.abs(skew) > Math.abs(proxy.skew)) {
            proxy.skew = skew;
            gsap.to(proxy, {
              skew: 0,
              duration: 0.8,
              ease: "power3.out",
              overwrite: true,
              onUpdate: () => setSkew(proxy.skew),
            });
          }
        },
      });
    });
  }
};

// animate closing section function
const animateClosingSection = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".closing_section_wrapper",
      start: "top 80%",
      end: "bottom top",
      toggleActions: "play none none none",
    },
  });

  tl.from(".closing_section_video", {
    opacity: 0,
    xPercent: -100,
    duration: 1,
    ease: "power2.out",
  });

  SplitText.create(".closing_section_quote", {
    type: "words,lines",
    autoSplit: true,
    onSplit: (self) => {
      tl.from(
        self.lines,
        {
          xPercent: -100,
          opacity: 0,
          filter: "blur(10px)",
          duration: 1,
          ease: "power2.out",
          stagger: 0.2,
        },
        1,
      );
    },
  });
};

export default FindUsAnimation;
