"use client";

import { Button } from "@/components/ui/button";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CategoryType } from "@/types/category.type";
import { ChevronDown } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

type HoverCardCategoriesProps = {
  categories: CategoryType[];
};
const HoverCardCategories = ({ categories }: HoverCardCategoriesProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const isActive = searchParams.get("category");

  const handleOnClick = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    newParams.set("category", slug);
    newParams.delete("page");

    router.push(`/menus?${newParams.toString()}`, { scroll: false });
  };

  const handleResetFilter = (e: React.MouseEvent) => {
    e.preventDefault();

    const newParams = new URLSearchParams(searchParams);
    newParams.delete("category");

    router.push(`/menus?${newParams.toString()}`, { scroll: false });
  };

  return (
    <Popover>
      <PopoverTrigger
        className={cn(
          "flex h-full items-center justify-between gap-4 px-4 ring",
          isActive && "bg-searah-cream-500 text-white",
        )}
      >
        <p className="font-geist-sans text-xs uppercase sm:text-base">
          Kategori
        </p>
        <ChevronDown />
      </PopoverTrigger>
      <PopoverContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="rounded p-2 sm:w-[500px]"
      >
        <div className="font-geist-sans grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
          {categories.map((ctg) => (
            <Button
              variant={"ghost"}
              key={ctg.id}
              onClick={(e) => handleOnClick(ctg.slug, e)}
              className={cn(
                "hover:text-searah-cream-500 w-full rounded-none ring",
                isActive === ctg.slug && "bg-searah-cream-500 text-white",
              )}
            >
              {ctg.name}
            </Button>
          ))}
        </div>
        {searchParams.get("category") && (
          <h2
            onClick={handleResetFilter}
            className="ms-auto mt-5 w-fit cursor-pointer bg-zinc-200 px-4 py-1 text-right text-red-500 hover:bg-red-300 hover:text-red-600"
          >
            Reset Filter
          </h2>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default HoverCardCategories;
