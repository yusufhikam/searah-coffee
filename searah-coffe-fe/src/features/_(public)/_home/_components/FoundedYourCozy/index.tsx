"use client";

import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import { useRef } from "react";
import gsap from "gsap";

const FoundedYourCozy = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!wrapperRef.current) return;

    document.fonts.ready.then(() => {
      const title = SplitText.create("#founded_title", {
        type: "words,chars,lines",
      });

      gsap.from(title.lines, {
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none none",
        },
        yPercent: 200,
        duration: 1.5,
        opacity: 0,
        stagger: 0.3,
        ease: "bounce.inOut",
      });
    });
  }, []);

  return (
    <>
      <section
        ref={wrapperRef}
        className="relative flex h-dvh w-full items-center justify-center overflow-hidden border-b border-black px-0 sm:px-0"
      >
        <hr className="absolute top-10 left-0 z-[2] block w-1/2 rounded-lg ring ring-black sm:hidden" />
        <h2
          id="founded_title"
          className="font-zalandoSansExpanded border border-black p-4 text-left text-4xl font-black sm:m-auto sm:border-none sm:p-0 sm:text-center sm:text-7xl/relaxed"
        >
          SUDAH TEMUKAN TEMPAT NYAMANMU UNTUK BERBAGI CERITA ?
        </h2>
        {/* <div className="absolute bottom-0 z-[2] flex items-center bg-black mix-blend-difference">
          test
          <ArrowLogoStaticLoop
            rotateImages
            animateScroll
            direction="left"
            speed={40}
          />
        </div> */}
      </section>
    </>
  );
};

export default FoundedYourCozy;
