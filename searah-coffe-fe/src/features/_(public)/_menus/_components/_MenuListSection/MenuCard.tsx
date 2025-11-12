"use client";

import { Button } from "@/components/ui/button";
import { baseStorageUrl, moneyFormatter } from "@/lib/utils";
import { MenusType } from "@/types/product.type";
import Image from "next/image";

type MenuCardProps = {
  menu: MenusType;
};

export default function MenuCard({ menu }: MenuCardProps) {
  // useEffect(() => {
  //   if (menu) {
  //     const timer = setTimeout(() => {
  //       ScrollSmoother.refresh();
  //     }, 200);

  //     return () => clearTimeout(timer);
  //   }
  // }, [menu]);

  return (
    <div className="menu-card-wrapper flex h-full flex-col justify-between border">
      {/* product thumbnail */}
      <div className="overflow-hidden">
        <Image
          src={`${baseStorageUrl}/${menu.thumbnail}`}
          alt={menu.name}
          width={400}
          height={400}
          className="aspect-[4/5] h-full w-full object-cover object-center transition-transform duration-500 ease-initial hover:scale-125"
        />
      </div>

      {/* product info */}
      <div className="font-vcNudgeNormal relative z-[1] flex items-center justify-center p-2 ring sm:static sm:justify-between">
        <div className="space-y-2">
          <h5 className="text-center sm:text-left">{menu.name}</h5>

          <p className="text-center sm:text-left">
            {" "}
            {moneyFormatter(menu.price)}
          </p>
        </div>

        <Button
          variant={"ghost"}
          size={"icon"}
          title="Quick View Detail"
          className="hover:bg-searah-cream-500 transition-color group absolute -top-[60%] right-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white duration-300 sm:static"
        >
          <Image
            src={"/images/logo/Logo_arrow.png"}
            alt="arrow logo"
            width={10}
            height={10}
            className="m-auto invert transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12 group-hover:invert-0"
          />
        </Button>
      </div>
    </div>
  );
}
