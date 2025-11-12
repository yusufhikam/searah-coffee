import { cn } from "@/lib/utils";
import Image from "next/image";

const coffeeAttributes = [
  {
    path: "/images/atribut coffee/alat_1.png",
  },
  {
    path: "/images/atribut coffee/alat_2.png",
  },
  {
    path: "/images/atribut coffee/alat_3.png",
  },
  {
    path: "/images/atribut coffee/alat_4.png",
  },
  {
    path: "/images/atribut coffee/alat_5.png",
  },
  {
    path: "/images/atribut coffee/alat_6.png",
  },
  {
    path: "/images/atribut coffee/alat_7.png",
  },
  {
    path: "/images/atribut coffee/alat_8.png",
  },
  {
    path: "/images/atribut coffee/alat_9.png",
  },
];

const FloatingCoffeeAttributes = () => {
  return coffeeAttributes.map((item, index) => {
    let top = Math.random() * 100;
    let left = Math.random() * 100;
    const randomDataSpeed = Math.min(1, Math.max(0, 0.3 + Math.random() * 0.7));

    if (top < 35 && top > 65) top = top < 50 ? 35 : 65;
    if (left < 35 && left > 65) left = left < 50 ? 35 : 65;

    const rotate = (Math.random() - 0.5) * 40;

    return (
      <Image
        data-speed={randomDataSpeed}
        data-lag={randomDataSpeed * 2}
        key={index}
        src={item.path}
        alt={`coffee attribute ${index + 1}`}
        width={500}
        height={500}
        style={{
          top: `${top}%`,
          left: `${left}%`,
          transform: `rotate(${rotate}deg)`,
        }}
        className={cn(
          "image_attribute_coffee absolute -z-[1] size-30 object-cover mix-blend-difference drop-shadow-lg drop-shadow-black/30",
        )}
      />
    );
  });
};

export default FloatingCoffeeAttributes;
