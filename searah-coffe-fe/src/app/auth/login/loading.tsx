import { Loader2 } from "lucide-react";
import React from "react";

const LoginLoading = () => {
  return (
    <div className="flex h-dvh w-dvw items-center justify-center bg-black text-white">
      <div className="">
        <Loader2 className="size-10 animate-spin" />
      </div>
    </div>
  );
};

export default LoginLoading;
