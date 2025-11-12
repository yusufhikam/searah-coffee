"use client";

import Image from "next/image";
import React from "react";

import BannerImage from "../../../../../../public/images/CHAWIS_13.png";

const WhyQuote = () => {
  return (
    <div className="why_section_quote_wrapper flex w-full flex-col items-start justify-between sm:flex-row">
      <div className="h-full sm:w-2/3">
        <h2 className="why_section_quote w-full text-4xl font-black md:text-4xl lg:text-7xl 2xl:text-8xl">
          KAMI PERCAYA RASA TERBAIK HADIR SAAT KETULUSAN DAN ARAH BERJALAN
          BERDAMPINGAN.
        </h2>
      </div>

      <div
        // style={{ backgroundImage: "url('/images/chawis_13.png')" }}
        className={`relative aspect-[4/5] h-full w-full overflow-hidden bg-cover sm:w-1/3`}
      >
        <Image
          src={BannerImage}
          alt="Banner Image"
          fill
          sizes="(min-width: 768px) 100vw, 50vw"
          className="h-full w-full object-cover object-center"
        />
      </div>
    </div>
  );
};

export default WhyQuote;
