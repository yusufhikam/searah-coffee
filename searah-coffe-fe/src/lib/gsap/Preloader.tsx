import Image from "next/image";
import React from "react";
import ArrowLogo from "../../../public/images/logo/Logo_arrow.png";

const Preloader = () => {
  return (
    <section className="bg-searah-cream-500 preloader_wrapper fixed z-10 flex h-dvh w-full items-center justify-center gap-4 overflow-hidden">
      <div
        style={{
          clipPath: "inset(40% 45% 40% 45%)", // urutannya atas, kanan, bawah, kiri
          scale: 0,
          opacity: 0,
        }}
        className="reveal_bg absolute inset-0 z-[3] bg-white"
      />

      <div className="logo_wrapper relative flex h-1/2 w-full items-center justify-end sm:w-3/5">
        <div
          style={{ opacity: 0 }}
          className="preloader_logo_wrapper bg-searah-cream-600 absolute left-1/2 z-[2] -translate-x-1/2"
        >
          <Image
            src={ArrowLogo}
            alt="logo"
            priority
            className="preloader_logo p-5"
          />
        </div>

        <div className="w-2/3 overflow-hidden sm:w-auto">
          <h2
            // style={{ opacity: 0 }}
            className="font-chatime preloader_title ms-10 text-5xl text-white md:text-7xl lg:text-8xl"
          >
            <span className="text-7xl sm:text-9xl">S</span>earah{" "}
            <span className="font-poppins font-semibold">Coffee</span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Preloader;
