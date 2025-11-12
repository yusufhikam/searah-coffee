// import Image from "next/image";
// import beanSvg from "../../../../../../public/bean.svg";
import dynamic from "next/dynamic";

const ScrollerLink = dynamic(() => import("@/components/ScrollerLink"));
export default function HeroSection() {
  return (
    <section className="hero_section_wrapper h-dvh bg-[url('/images/background_hero.png')] bg-cover bg-scroll bg-center object-cover object-center px-10 py-5 text-white sm:mx-5 sm:mt-5 sm:rounded-xl">
      <div className="font-vcNudgeNormal flex h-full flex-col items-center justify-between gap-4 sm:items-start">
        <div>
          <h1 className="hero_section_title mt-20 text-7xl font-bold uppercase sm:text-8xl">
            Ngopi <br /> Bareng, <br /> Searah Tujuan.
          </h1>

          <hr className="hero_section_line mt-2 w-1/2" />
        </div>

        <div className="flex flex-col items-center gap-10 pb-5 sm:items-start">
          <p className="hero_section_subtitle mt-4 indent-8 text-base text-shadow-black/30 text-shadow-lg sm:w-1/2 sm:text-xl">
            Ruang singgah untuk kopi, cerita, dan ide yang bertemu di satu arah
            — karena setiap perjalanan butuh jeda yang hangat.
          </p>

          <ScrollerLink
            href="/menus"
            title="Lihat Semua Menu"
            fontSize="lg"
            className="w-64 overflow-hidden border-none bg-zinc-900 py-0 ring"
            itemAlign="between"
            positionArrow="static"
            arrowColor="white"
            arrowWidth={15}
            linkHeight={10}
          />
        </div>
      </div>
    </section>
  );
}
