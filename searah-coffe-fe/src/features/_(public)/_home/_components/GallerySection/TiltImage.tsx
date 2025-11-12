"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { MouseEventHandler, useRef } from "react";

type Props = {
  image: {
    src: string;
    alt: string;
  };
  reverse: boolean;
};

const TiltImage = ({ image, reverse }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const frame = useRef<number | null>(null);

  const handleOnEnter: MouseEventHandler<HTMLDivElement> = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const rect = currentTarget.getBoundingClientRect();

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const xNorm = (x / rect.width) * 2 - 1;
    const yNorm = (y / rect.height) * 2 - 1;

    const rotateX = yNorm * -10;
    const rotateY = xNorm * 10;

    cancelAnimationFrame(frame.current!);

    // using requestAnimationFrame for smoother animation and better performance
    frame.current = requestAnimationFrame(() => {
      if (cardRef.current) {
        cardRef.current.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
      }
    });
  };

  // reset the animation
  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = `rotateX(0deg) rotateY(0deg) translateZ(0px)`;
    }
  };

  const isReverse = reverse
    ? " sm:translate-y-1/2 sm:translate-x-0 translate-x-10"
    : "-translate-x-10 sm:-translate-x-0";

  return (
    <div
      onMouseMove={handleOnEnter}
      onMouseLeave={handleMouseLeave}
      className="find_us_section_tilt_image relative aspect-[4/5] h-full w-10/12 perspective-[1000px] sm:h-72 sm:w-52"
    >
      <div
        ref={cardRef}
        style={{
          transformStyle: "preserve-3d",
        }}
        key={image.alt}
        className={cn(
          "relative h-full w-full overflow-hidden transition-transform duration-300 ease-out will-change-transform",
          isReverse,
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 768px) 50vw, (min-width: 1200px) 33vw"
          className="h-full w-full bg-cover object-cover"
        />

        {/* efek depth */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent"
          style={{
            transform: "translateZ(30px)", // sedikit maju biar kelihatan kedalaman
          }}
        />
      </div>
    </div>
  );
};

export default TiltImage;
