"use client";

import gsap from "gsap";
import { MouseEventHandler, useEffect, useRef } from "react";

const CircleCursor = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = document.createElement("div");

    cursor.style.cssText = `
        position: absolute;
        width: 200px;
        height: 200px;
        border-radius: 50%;
        background-color: #8a5b37;
        mix-blend-mode: difference;
        pointer-events: none;
        cursor: none;
        transition: transform 0.1s;
        transform: scale(0);
        z-index: 3;
        `;

    wrapperRef.current?.appendChild(cursor);
    cursorRef.current = cursor;

    return () => cursor.remove();
  }, []);

  const handleMouseMove: MouseEventHandler<HTMLDivElement> = (e) => {
    if (!cursorRef.current || !wrapperRef.current) return;

    const { currentTarget, clientX, clientY } = e;

    const rest = currentTarget.getBoundingClientRect();

    const x = clientX - rest.left - 100; // -100 because width/height the cursor is 200px
    const y = clientY - rest.top - 100;

    gsap.to(cursorRef.current, {
      x,
      y,
      scale: 1.2,
      ease: "power3.out",
      duration: 0.2,
    });
  };

  const handleMouseLeave = () => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      scale: 0,
      ease: "power3.out",
      duration: 0.2,
    });
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0 z-[1] h-dvh w-dvw cursor-none overflow-hidden bg-zinc-950 mix-blend-difference"
    />
  );
};

export default CircleCursor;
