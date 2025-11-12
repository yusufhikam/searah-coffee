"use client";

import dynamic from "next/dynamic";

const MenuInfoListAnimation = dynamic(() => import("./MenuInfoListAnimation"), {
  ssr: false,
});

export default function MenuAnimations() {
  return (
    <>
      <MenuInfoListAnimation />
    </>
  );
}
