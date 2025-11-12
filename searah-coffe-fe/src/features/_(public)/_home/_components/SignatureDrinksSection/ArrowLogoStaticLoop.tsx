import { cn } from "@/lib/utils";
import Image from "next/image";

type Props = {
  rotateImages?: boolean;
  animateScroll?: boolean;
  direction?: "left" | "right";
  speed?: number; // in second
  className?: string;
  wrapperClassName?: string;
  logoWidth?: number;
};
const ArrowLogoStaticLoop = ({
  rotateImages = false,
  animateScroll = false,
  speed = 40,
  direction = "left",
  className,
  wrapperClassName,
  logoWidth = 28,
}: Props) => {
  const isAnimate = animateScroll
    ? {
        animation: `scroll-${direction} ${direction === "left" ? "forwards" : "reverse"} infinite linear ${speed}s`,
      }
    : {};

  return (
    <div
      style={isAnimate}
      className={cn(
        "flex w-max items-center gap-4 [will-change:transform]",
        wrapperClassName,
      )}
    >
      {[...Logos, ...Logos].map((logo, i) => (
        <Image
          key={i}
          src={logo.src}
          alt={logo.alt}
          width={logoWidth}
          height={logoWidth}
          style={{
            width: `${logoWidth}px`,
            height: `${logoWidth}px`,
          }}
          className={cn(
            "arrow_logo_loop_img object-cover",
            logoWidth && `w-[${logoWidth}px] h-[${logoWidth}px]`,
            rotateImages && "rotate-180",
            className,
            logoWidth && `w-${logoWidth} h-${logoWidth}`,
          )}
        />
      ))}
    </div>
  );
};

export default ArrowLogoStaticLoop;

const Logos = Array.from({ length: 25 }, (_, index) => ({
  src: "/images/logo/Logo_arrow.png",
  alt: `logo ${index + 1}`,
  width: 48,
  height: 48,
}));
