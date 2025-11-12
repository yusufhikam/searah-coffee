"use client";

import { CategoryType } from "@/types/category.type";
import HoverCardCategories from "./HoverCardCategories";
import PopoverPriceFilter from "./PriceFilter";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import SearchBar from "@/components/SearchBar";

type MenuFilterBarProps = {
  categories: CategoryType[];
};

const MenuFilterBar = ({ categories }: MenuFilterBarProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasParams =
    searchParams.toString().length > 0 && !searchParams.get("page");

  const handleResetFilters = () => {
    router.push("/menus", { scroll: false });
  };

  return (
    <div className="font-vcNudgeNormal mb-20 space-y-3 px-2">
      <h3 className="text-center sm:text-left">Filter menu menurut</h3>
      <div className="relative mx-auto flex h-10 w-fit items-center justify-start sm:mx-0">
        {/* category bar */}
        <HoverCardCategories categories={categories} />

        {/* min price bar */}
        <PopoverPriceFilter queryParams="min_price" />
        {/* max price bar */}
        <PopoverPriceFilter queryParams="max_price" />

        {hasParams && (
          <Button
            onClick={handleResetFilters}
            variant={"destructive"}
            title="Reset Filter"
            className="group absolute right-1/2 -bottom-32 h-10 translate-x-1/2 sm:-right-[9rem] sm:bottom-0 sm:translate-x-0"
          >
            <X />
            Reset Filter
          </Button>
        )}
      </div>
      <SearchBar className="mt-10 block h-10 overflow-hidden bg-white text-black sm:hidden" />
    </div>
  );
};

export default MenuFilterBar;
