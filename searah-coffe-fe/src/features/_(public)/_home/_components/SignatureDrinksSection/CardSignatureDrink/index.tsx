"use client";

import { SignatureDrinksType } from "@/types/product.type";
import CardSignatureDrinkItem from "./CardSignatureDrinkItem";
import gsap from "gsap";
import { useEffect, useState } from "react";

type CardSignatureDrinkProps = {
  products: SignatureDrinksType[];
};

export default function CardSignatureDrink({
  products,
}: CardSignatureDrinkProps) {
  const [isDesktop, setIsDesktop] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="card_signature_drink_wrapper relative z-[2] mt-40 sm:h-[350px] sm:border sm:border-white sm:bg-gradient-to-b sm:from-black sm:to-white">
      <div className="inset-x-0 bottom-0 space-y-5 sm:absolute sm:-space-y-36">
        {products &&
          products.map((product, i) => {
            const style = isDesktop
              ? {
                  transform: getNumberOfItem(i, products.length).transform,
                }
              : undefined;

            return (
              <CardSignatureDrinkItem
                style={style}
                onMouseEnter={(e) => onEnter(e.currentTarget, i)}
                onMouseLeave={(e) => onLeave(e.currentTarget, i)}
                product={product}
                key={product.id}
                className={`rounded-[1rem] sm:rounded-t-[1rem]`}
              />
            );
          })}
      </div>
    </section>
  );
}

const onEnter = (e: HTMLDivElement, index: number) => {
  // if (window.innerWidth < 768) return;
  const isMobile = window.innerWidth < 768;

  gsap.to(e, {
    yPercent:
      index === getNumberOfItem(index, 3).lastIndex ? 0 : isMobile ? -4 : -55,
    duration: 0.5,
    // height: "300px",
    ease: "back.inOut",
    rotate: "1.5deg",
    // scale: index === getNumberOfItem(index, 3).lastIndex ? 1 : 1,
    borderRadius: "1rem 1rem 1rem 1rem",
  });
};

const onLeave = (e: HTMLDivElement, index: number) => {
  // if (window.innerWidth < 768) return;
  const isMobile = window.innerWidth < 768;

  gsap.to(e, {
    yPercent: 0,
    duration: 0.5,
    // height: "250px",
    // scale: getNumberOfItem(index, 3).scale,
    ease: "back.inOut",
    rotate: `${getNumberOfItem(index, 3).rotate}deg`,
    borderRadius: `1rem 1rem ${isMobile ? "1rem 1rem" : "0rem 0rem"}`,
  });
};

export const getNumberOfItem = (i: number, length: number) => {
  // define the last index of the array
  const lastIndex = length - 1;
  // calculate the scale number except the last array item
  const scale = 1 - (length - 1 - i) * 0.1;
  // calculate the rotate number between (-)number and (+)number
  const pseudoRandomNumber = Math.sin(i * 1.7 + 0.3) * 5;
  // calculate the rotate number except the last array item
  const rotate =
    i !== lastIndex && i % 2 === 0
      ? -2 * pseudoRandomNumber
      : 1 * pseudoRandomNumber * (lastIndex - i);

  const transform = `scale(${scale}) rotate(${rotate}deg)`;

  return {
    transform,
    scale,
    rotate,
    lastIndex,
  };
};
