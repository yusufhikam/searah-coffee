import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  arrowWidth?: number;
  // arrowHeight?: number;
  arrowColor?: "black" | "white";
  fontSize?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl";
  fontWeight?: "normal" | "bold" | "semibold" | "black";
  className?: string;
  href: string;
  hiddenarrow?: boolean;
  positionArrow?: "static" | "absolute";
  itemAlign?: "center" | "between";
  linkHeight?: number;
};

const ScrollerLink = ({
  linkHeight = 16,
  arrowWidth = 23,
  // arrowHeight = 23,
  className,
  fontSize = "3xl",
  fontWeight = "normal",
  title,
  href,
  arrowColor = "black",
  hiddenarrow = false,
  positionArrow = "absolute",
  itemAlign = "center",
}: Props) => {
  return (
    <Link
      href={href}
      className={cn(
        "font-vcNudgeNormal categories_section_item_link group relative flex items-center gap-5 border-b-2 px-2 uppercase",

        className,
        `text-${fontSize}`,
        `font-${fontWeight}`,
        linkHeight && `h-${linkHeight}`,

        itemAlign === "center" && "justify-center",
        itemAlign === "between" && "justify-between",
      )}
    >
      <div className="bg-searah-cream-500 absolute inset-0 origin-bottom scale-y-0 transition-all duration-300 ease-in-out group-hover:scale-y-100" />
      <div className="relative flex h-full items-center justify-center overflow-hidden">
        {[0, 1].map((i) => (
          <h2
            key={i}
            className={cn(
              "z-[1] transition-all duration-300 group-hover:font-bold group-hover:text-white",
              i === 0
                ? "absolute translate-y-52 group-hover:translate-y-0"
                : "group-hover:-translate-y-52",
            )}
          >
            {title}
          </h2>
        ))}
      </div>
      <Image
        src={"/images/logo/Logo_arrow.png"}
        alt="arrow"
        width={arrowWidth}
        height={arrowWidth}
        style={{
          width: `${arrowWidth}px`,
          height: `${arrowWidth}px`,
        }}
        className={cn(
          `origin-bottom transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12`,
          arrowWidth && `w-[${arrowWidth}px] h-[${arrowWidth}px]`,
          arrowColor === "black" && "invert group-hover:invert-0",
          positionArrow === "absolute" && "absolute right-1/5",
          hiddenarrow ? "hidden" : "block",
        )}
      />
    </Link>
  );
};

export default ScrollerLink;
