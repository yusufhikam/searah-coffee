import { cn } from "@/lib/utils";
import { ChevronsRightIcon } from "lucide-react";
import Image from "next/image";

type CategoryTitleProps = {
  category?: string | number | undefined;
};
const CategoryTitle = ({ category }: CategoryTitleProps) => {
  return (
    <div className="my-28 flex items-center justify-between gap-5 px-5">
      <div className="hidden flex-1 items-center gap-4 sm:flex">
        <div className="h-10 w-10 rounded-full bg-white" />
        <div className="relative w-full">
          <hr className="ring" />
          <ChevronsRightIcon className="absolute inset-y-1/2 -right-5 size-10 -translate-y-1/2" />
        </div>
      </div>

      <div className="relative w-full sm:w-fit">
        {category && (
          <p className="font-vcNudgeNormal absolute -top-1/3 right-0 flex items-center gap-2">
            <span className="text-searah-cream-500 font-black">
              <Image
                src={"/images/logo/Logo_arrow.png"}
                alt="logo"
                width={12}
                height={12}
              />
            </span>
            Kategori{" "}
          </p>
        )}

        <h2
          className={cn(
            "font-zalandoSansExpanded text-right text-5xl font-black text-pretty uppercase sm:text-6xl",
            !category && "text-center",
          )}
        >
          {category ? category : "Semua Menu"}
        </h2>
      </div>
    </div>
  );
};

export default CategoryTitle;
