"use client";

import { MenusType, ResponseProductPaginationType } from "@/types/product.type";
import MenuCard from "./MenuCard";
import DataNotFound from "@/components/DataNotFound";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/all";

type MenuLIstProps = {
  menus: ResponseProductPaginationType<MenusType>["data"];
};

export default function MenuListSection({ menus }: MenuLIstProps) {
  useEffect(() => {
    if (menus) {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [menus]);

  return (
    <>
      {menus.data.length > 0 && (
        <h5 className="mt-20 mb-5 ml-5 text-left sm:mr-5 sm:text-right">
          Menampilkan {menus.data.length} dari {menus.total} data menu
        </h5>
      )}

      <section
        id="menu-list"
        className="grid h-full grid-cols-2 gap-5 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
      >
        {menus && menus.data.length > 0 ? (
          menus.data.map((menu) => <MenuCard key={menu.id} menu={menu} />)
        ) : (
          <DataNotFound
            title="Menu Tidak Ditemukan"
            message="Menu yang kamu cari saat ini sedang tidak tersedia."
            className="col-span-full"
          />
        )}
      </section>
    </>
  );
}
