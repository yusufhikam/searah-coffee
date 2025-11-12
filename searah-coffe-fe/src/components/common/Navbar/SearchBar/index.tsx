"use client";

import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import React from "react";

const SearchBar = () => {
  return (
    <Button
      variant={"outline"}
      size={"icon-lg"}
      className="absolute top-2 right-15 rounded-full"
    >
      <Search />
    </Button>
  );
};

export default SearchBar;
