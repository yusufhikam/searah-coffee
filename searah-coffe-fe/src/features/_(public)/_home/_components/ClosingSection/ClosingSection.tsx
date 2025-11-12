"use client";

import LogoLoop from "@/components/LogoLoop";
import gsap from "gsap";
import { MouseEventHandler, useEffect, useRef } from "react";

const ClosingSection = () => {
  const blubRef = useRef<HTMLDivElement>(null);
  const closingWrapperRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const blub = document.createElement("div");
    blub.style.cssText = `
    position: absolute;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background-color: white;
    mix-blend-mode: difference;
    pointer-events: none;
    cursor: none;
    transition: transform 0.1s;
    transform: scale(0);
    z-index: 3;
  `;
    closingWrapperRef.current?.appendChild(blub);
    blubRef.current = blub;

    return () => blub.remove();
  }, []);

  const handleBlub: MouseEventHandler<HTMLElement> = (e) => {
    if (!blubRef.current || !closingWrapperRef.current) return;

    closingWrapperRef.current.style.cursor = "none";

    const { clientX, clientY, currentTarget } = e;

    const rect = currentTarget.getBoundingClientRect();

    const x = clientX - rect.left - 100;
    const y = clientY - rect.top - 100;

    gsap.to(blubRef.current, {
      x,
      y,
      scale: 1.2,
      ease: "power3.out",
      duration: 0.2,
    });
  };

  const handleMouseLeave: MouseEventHandler<HTMLHeadingElement> = () => {
    if (!blubRef.current) return;
    gsap.to(blubRef.current, {
      scale: 0,
      ease: "power3.out",
      duration: 0.2,
    });
  };

  return (
    <section
      ref={closingWrapperRef}
      onMouseMove={handleBlub}
      onMouseLeave={handleMouseLeave}
      className="closing_section_wrapper relative mt-20 flex h-[80dvh] items-start gap-2 bg-zinc-950 text-white sm:h-dvh"
    >
      {/* <div className="mb-20 flex items-start gap-2 sm:mb-0"> */}
      <video
        // onMouseEnter={onHoverVideo}
        // onMouseLeave={onLeaveVideo}
        src="/videos/chawis_4.mp4"
        className="closing_section_video z-[2] w-1/3 grayscale transition-colors duration-500 ease-linear hover:grayscale-0 sm:w-1/4"
        muted
        autoPlay
        loop
      />

      <h2 className="font-vcNudgeNormal closing_section_quote relative text-3xl font-black uppercase sm:text-7xl">
        Hati yang tenang menciptakan rasa yang searah. <br />
        Di sinilah setiap cangkir menemukan tujuannya.
      </h2>
      {/* </div> */}

      <div className="absolute inset-x-0 bottom-0">
        <LogoLoop logos={logos} speed={40} logoHeight={80} scaleOnHover />
      </div>
    </section>
  );
};

const logos = Array(10).fill({
  src: "/images/logo/Logo.png",
  alt: `logo`,
  width: 48,
  height: 48,
});

export default ClosingSection;
