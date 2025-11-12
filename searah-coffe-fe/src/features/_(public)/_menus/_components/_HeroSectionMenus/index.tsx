import ButtonScrollTo from "./ButtonScrollTo";
import Image from "next/image";

const HeroSectionMenus = () => {
  return (
    <section className="relative h-dvh text-white">
      <div className="overlay absolute inset-0 z-[1] h-full w-full bg-black/30" />
      <video
        autoPlay
        loop
        muted
        src={"/videos/output2.mp4"}
        className="absolute top-0 z-0 h-full w-dvw object-cover object-center"
      />

      <h2 className="font-vcNudgeNormal absolute inset-x-1/2 top-1/2 z-[2] w-full -translate-x-1/2 -translate-y-1/2 text-center text-4xl font-black sm:text-5xl">
        Temukan Rasa yang{" "}
        <span className="font-chatime text-6xl font-normal">
          <span className="text-7xl">S</span>earah
        </span>{" "}
        dengan Seleramu.
      </h2>

      <div className="absolute inset-x-1/2 bottom-10 z-[2] flex w-full -translate-x-1/2 items-center justify-center">
        <ButtonScrollTo
          scrollTo="#menu-list"
          title="Lihat Menu"
          className="bg-searah-cream-500 flex h-10 cursor-pointer items-center justify-between rounded-none text-xl ring ring-black hover:-translate-y-2"
        >
          <Image
            src={"/icons/chevron-box-down.svg"}
            alt="chevron-icon"
            width={40}
            height={40}
            className="h-auto w-auto"
          />
        </ButtonScrollTo>
      </div>
    </section>
  );
};

export default HeroSectionMenus;
