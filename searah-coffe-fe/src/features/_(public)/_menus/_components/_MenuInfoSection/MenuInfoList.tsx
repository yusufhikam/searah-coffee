import { cn } from "@/lib/utils";
import Image from "next/image";

type MenuInfoListProps = {
  className?: string;
};

const MenuInfoList = ({ className }: MenuInfoListProps) => {
  return (
    <div
      className={cn("menu_info_list_wrapper mt-10 flex-1 sm:px-5", className)}
    >
      {menuList.map((item, idx) => (
        <div
          key={idx}
          className="group relative flex items-center justify-between border-b px-5 py-3 sm:px-0"
        >
          <div className="bg-searah-cream-500 absolute inset-0 z-0 origin-left scale-x-0 transition-transform duration-500 ease-initial group-hover:scale-x-100" />

          <div className="z-[1] flex-1">
            <h4 className="font-black">#{idx + 1}</h4>
          </div>

          <div className="z-[1] flex-2">
            <h3 className="font-vcNudgeNormal w-full text-left text-lg font-light uppercase sm:text-3xl">
              {item}
            </h3>
          </div>

          <div className="z-[1] rounded-full border bg-black p-3">
            <Image
              src={"/images/logo/Logo_arrow.png"}
              alt="searah_logo"
              width={10}
              height={10}
              className=""
            />
          </div>
        </div>
      ))}
    </div>
  );
};

const menuList = [
  "Menu Variant Baru",
  "Searah Promo",
  "Kolaborasi",
  "Pekerjaan",
  "Searah Event",
];

export default MenuInfoList;
