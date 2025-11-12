import React from "react";
import WhyHighlights from "./WhyHighlights";
import WhyQuote from "./WhyQuote";

const WhySearahSection = () => {
  return (
    <section className="font-vcNudgeNormal why_section_wrapper bg-white px-5 py-10 text-black">
      <div className="space-y-5">
        <h2 className="why_section_title text-6xl font-black">WHY SEARAH ?</h2>
        <p className="why_section_subtitle">
          —Karena setiap detail kami tuangkan untuk satu hal—Rasa.
        </p>
      </div>

      <div className="flex flex-col items-center justify-between gap-40 sm:gap-40 lg:gap-20">
        <WhyHighlights />

        <WhyQuote />
      </div>
    </section>
  );
};

export default WhySearahSection;
