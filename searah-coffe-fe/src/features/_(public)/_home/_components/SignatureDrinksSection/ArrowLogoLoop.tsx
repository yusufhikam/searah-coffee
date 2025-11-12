"use client";

import dynamic from "next/dynamic";

const LogoLoop = dynamic(() => import("@/components/LogoLoop"), {
  ssr: false,
});

const Logos = [
  {
    src: "/images/logo/Logo_arrow.png",
    alt: `logo`,
    width: 48,
    height: 48,
  },
  {
    src: "/images/logo/Logo_arrow.png",
    alt: `logo`,
    width: 48,
    height: 48,
  },
  {
    src: "/images/logo/Logo_arrow.png",
    alt: `logo`,
    width: 48,
    height: 48,
  },
  {
    src: "/images/logo/Logo_arrow.png",
    alt: `logo`,
    width: 48,
    height: 48,
  },
  {
    src: "/images/logo/Logo_arrow.png",
    alt: `logo`,
    width: 48,
    height: 48,
  },
];

const ArrowLogoLoop = () => {
  return (
    <LogoLoop
      logos={Logos}
      speed={20}
      direction="left"
      logoHeight={48}
      pauseOnHover={false}
      width={"full"}
      gap={40}
    />
  );
};

// ArrowLogoLoop.displayName = "ArrowLogoLoop";

export default ArrowLogoLoop;
