"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "./ui/input";
import { SearchIcon, X } from "lucide-react";
import { useEffect, useState } from "react";
import useDebounce from "@/hooks/useDebounce";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

type SearchBarProps = {
  placeholder?: string;
  className?: string;
  callbacks?: () => void;
};

export default function SearchBar({
  placeholder = "Search Something",
  className,
  callbacks,
}: SearchBarProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");

  const debouncedValue = useDebounce(searchValue, 500);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (debouncedValue) {
      params.set("search", debouncedValue);
    } else {
      params.delete("search");
    }

    router.push(`?${params.toString()}`);
  }, [debouncedValue, router, searchParams]);

  return (
    <div className={cn("relative mt-5", className)}>
      <Input
        type="text"
        name="search"
        placeholder={placeholder}
        className={cn("h-full", callbacks && "rounded-full")}
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
        value={searchValue}
      />
      {debouncedValue ? (
        <Button
          type="button"
          variant="ghost"
          size={"icon"}
          className={cn(
            "absolute top-0 right-0 h-full w-10 cursor-pointer text-red-500 hover:bg-red-300 hover:text-red-700",
            callbacks && "rounded-full",
          )}
          onClick={() => {
            setSearchValue("");

            if (callbacks) callbacks();
          }}
        >
          <X />
        </Button>
      ) : (
        <Button
          onClick={() => {
            if (callbacks) callbacks();
          }}
          type="button"
          variant="ghost"
          size={"icon-lg"}
          className={cn(
            "group absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer bg-white text-zinc-400 hover:bg-white hover:text-zinc-700",
            callbacks && "rounded-full",
          )}
        >
          <SearchIcon className="size-5 origin-center transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-[20deg]" />
        </Button>
      )}
    </div>
  );
}
