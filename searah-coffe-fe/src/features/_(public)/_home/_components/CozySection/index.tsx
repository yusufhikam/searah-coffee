"use client";

import dynamic from "next/dynamic";

const CardCozy = dynamic(
  () => import("@/features/_(public)/_home/_components/CozySection/CardCozy"),
  { ssr: false },
);

const CozySection = () => {
  return (
    <section className="cozy_section_wrapper px-5 pb-0">
      <div className="space-y-5">
        <h2
          suppressHydrationWarning
          className="font-zalandoSansExpanded cozy_section_title text-5xl font-black sm:text-6xl"
        >
          FIND YOUR COZY
        </h2>

        <p
          suppressHydrationWarning
          className="font-vcNudgeNormal cozy_section_title sm:w-1/2"
        >
          —Temukan ruang nyaman untuk singgah, berbagi, dan merasa nyaman. Sudut
          kecil menjadi tempat untuk jeda, cerita dan rasa selalu berjalan
          <b> searah</b>.
        </p>
      </div>

      <hr className="cozy-hr-1 ms-auto mt-20 w-1/2 ring" />

      <CardCozy />

      <hr className="cozy-hr-2 me-auto mt-40 w-1/2 ring" />
    </section>
  );
};

export default CozySection;
