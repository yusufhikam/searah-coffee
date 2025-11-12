import ClosingSection from "../ClosingSection/ClosingSection";
import GallerySection from "../GallerySection";
import AddressAndOperational from "./AddressAndOperational";

export default function FindUsSection() {
  return (
    <>
      <section className="find_us_section_wrapper bg-zinc-950 pt-10 text-white">
        <div className="space-y-5 px-5">
          <h2 className="find_us_section_title font-zalandoSansExpanded text-6xl font-black">
            FIND US
          </h2>

          <p className="font-vcNudgeNormal find_us_section_title">
            —Temukan kami di tengah kota, dekat dengan langkahmu.
          </p>
        </div>

        <AddressAndOperational />

        <div className="mt-40 flex flex-col items-start justify-between -space-y-4 sm:flex-row sm:-space-y-0">
          {/* <div className="via-searah-cream-300 to-searah-cream-500 bg-gradient-to-b from-white from-0% via-30% to-70% bg-clip-text"> */}
          <h2 className="font-vcNudgeNormal find_us_section_quote text-searah-cream-500 text-7xl/[4.5rem] font-black text-clip">
            DATANG, <br />
            DUDUK, <br />
            DAN MARI SEARAH <br />
            BERSAMA.
          </h2>
          {/* </div> */}

          <div className="bg-searah-cream-500 find_us_section_tips sm:bg-searah-cream-400 font-poppins sm:1/3 space-y-4 p-4 text-black lg:w-1/4">
            <h3 className="font-bold">Tips Berkunjung</h3>
            <p className="text-justify indent-8">
              Untuk pengalaman terbaik, datang di pagi hari untuk menikmati kopi
              fresh brew atau sore hari untuk suasana yang lebih santai.
            </p>
          </div>
        </div>

        <hr className="m-auto my-20 w-1/3" />

        <GallerySection />

        <ClosingSection />
      </section>
    </>
  );
}
