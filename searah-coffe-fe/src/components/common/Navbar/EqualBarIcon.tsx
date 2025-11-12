import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import React, { SetStateAction } from "react";

type Props = React.ComponentProps<"button"> & {
  setIsOpen: React.Dispatch<SetStateAction<boolean>>;
  isOpen: boolean;
};

const EqualBarIcon = ({ setIsOpen, isOpen, ...props }: Props) => {
  return (
    <Button
      {...props}
      onClick={() => setIsOpen(!isOpen)}
      type="button"
      variant={"ghost"}
      size={"icon"}
      className={cn(
        "group absolute top-1 right-1 z-[12] h-10 w-10 cursor-pointer rounded-full",
        isOpen
          ? "border border-red-600 hover:bg-black"
          : "bg-zinc-900 hover:bg-zinc-950",
      )}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <hr
            key={index}
            className={`w-2/3 origin-center transition-all duration-300 ${!isOpen && `${index % 2 === 0 ? "group-hover:rotate-12" : "group-hover:-rotate-12"}`} ${isOpen && `${index % 2 === 0 ? "rotate-45" : "-rotate-45"} absolute border-2 border-red-500`} `}
          />
        ))}
      </div>
    </Button>
  );
};

export default EqualBarIcon;
