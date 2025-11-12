"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ScrollSmoother } from "gsap/all";
import { useLenis } from "lenis/react";

type ButtonScrollToProps = {
  title?: string;
  scrollTo: string;
  className?: string;
  children?: React.ReactNode;
};

export default function ButtonScrollTo({
  scrollTo,
  className,
  title = "Scroll to",
  children = null,
}: ButtonScrollToProps) {
  const lenis = useLenis();
  const handleOnClick = () => {
    // get scrollSmoother

    // get querySelector (id or class) of target by scrollTo props
    const target = document.querySelector(scrollTo) as HTMLElement;

    if (lenis && target) {
      lenis.scrollTo(target, {
        offset: 0,
        easing: (t) => 1 - Math.cos((t * Math.PI) / 2),
      });
    }
  };

  return (
    <Button onClick={handleOnClick} type="button" className={cn("", className)}>
      {children}
      {title}
    </Button>
  );
}
