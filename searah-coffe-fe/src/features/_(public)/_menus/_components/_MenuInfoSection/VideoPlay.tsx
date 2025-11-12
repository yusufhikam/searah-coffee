"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useState } from "react";

const MenuInfoVideoPlay = () => {
  const [mute, setMute] = useState<boolean>(true);

  return (
    <>
      <video
        onClick={() => setMute(!mute)}
        autoPlay
        loop
        muted={mute}
        src="/videos/1107.mp4"
      />

      <p className="font-zalandoSansExpanded absolute top-10 right-1/2 translate-x-1/2 text-black uppercase">
        Tap to play audio
      </p>

      <Button
        onClick={() => setMute(!mute)}
        className="group absolute top-1/2 left-1/2 h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-transparent opacity-30 transition-all duration-300 ease-in-out hover:scale-125 hover:bg-black hover:opacity-80"
      >
        <Image
          src={mute ? "/icons/volume-up.svg" : "/icons/volume-off.svg"}
          alt="volume-icon"
          width={50}
          height={50}
          className="h-[100px] w-[100px] invert transition-all duration-300 ease-in-out group-hover:invert-0"
        />
      </Button>
    </>
  );
};

export default MenuInfoVideoPlay;
