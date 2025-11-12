import FloatingCoffeeAttributes from "./FloatingCoffeeAttributes";

const AboutSection = () => {
  return (
    <section className="about_home_section_wrapper overflow-hidden px-5 py-20">
      <div className="relative">
        <h2
          // style={{ mixBlendMode: "difference" }}
          className="font-vcNudgeNormal about_home_section_title z-[2] text-center text-8xl font-black text-white uppercase mix-blend-difference"
        >
          Awal <br /> Yang <br />
          Searah
          {/* <span className="about_home_section_title">Awal</span> <br />
          <span className="about_home_section_title">Yang</span> <br />
          <span className="about_home_section_title">Searah</span> */}
        </h2>

        <div
          //   data-speed="1.5"
          // data-lag="1.5"
          className="about_home_section_desc font-vcNudgeNormal bg-searah-cream-300 m-auto mt-10 rounded-lg p-5 shadow-xl shadow-black/20 sm:w-1/2"
        >
          <p className="text-center indent-8">
            Kami percaya kopi lebih dari sekedar minuman—Ia jadi alasan orang
            saling bertemu dan berbagi arah. Dengan{" "}
            <span className="font-chatime text-lg">Searah</span> setiap cangkir
            menjadi ruang untuk berhenti sejenak, berbagi cerita, dan melangkah
            bersama.
          </p>
        </div>

        <FloatingCoffeeAttributes />
      </div>
    </section>
  );
};

export default AboutSection;
