"use client";

import { Button } from "@/components/ui/button";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

type PriceFilterProps = {
  queryParams: "min_price" | "max_price";
  className?: string;
};

const generatePriceList = () => {
  const prices: number[] = [];

  for (let i = 0; i < 8; i++) {
    if (i < 5) {
      prices.push(10 + i * 5);
    } else {
      prices.push(i * 10 - 10);
    }
  }

  return prices.map((price) => price * 1000);
};
const PopoverPriceFilter = ({ queryParams, className }: PriceFilterProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isActive, setIsActive] = useState(false);

  const isActiveParams = searchParams.get(queryParams);

  const handleOnClick = useCallback(
    (price: string, e: React.MouseEvent) => {
      e.preventDefault();
      const newParams = new URLSearchParams(searchParams);
      newParams.set(queryParams, price);
      newParams.delete("page");

      router.push(`/menus?${newParams.toString()}`, { scroll: false });
    },
    [searchParams, router, queryParams],
  );

  const handleResetFilter = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();

      const newParams = new URLSearchParams(searchParams);
      newParams.delete(queryParams);

      router.push(`/menus?${newParams.toString()}`, { scroll: false });
    },
    [searchParams, router, queryParams],
  );

  return (
    <Popover open={isActive} onOpenChange={setIsActive}>
      <PopoverTrigger
        className={cn(
          "flex h-full items-center justify-between gap-4 px-4 ring",
          isActive && "ring-searah-cream-500",
          isActiveParams && "bg-searah-cream-500 text-white",
          className,
        )}
      >
        <p className="font-geist-sans text-xs uppercase sm:text-base">
          {queryParams === "min_price" ? "Min Harga" : "Max Harga"}
        </p>
        <ChevronDown />
      </PopoverTrigger>
      <PopoverContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="rounded p-2 sm:w-[500px]"
      >
        <div className="font-geist-sans grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
          {generatePriceList().map((price, idx) => {
            return (
              <Button
                variant={"ghost"}
                key={idx}
                onClick={(e) => handleOnClick(price.toString(), e)}
                className={cn(
                  "hover:text-searah-cream-500 w-full rounded-none ring",
                  isActiveParams === price.toString() &&
                    "bg-searah-cream-500 text-white",
                )}
              >
                {price / 1000}K
              </Button>
            );
          })}
        </div>
        {searchParams.has(queryParams) && (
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

export default PopoverPriceFilter;
