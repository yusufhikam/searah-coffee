import dynamic from "next/dynamic";

const AboutSectionAnimation = dynamic(() => import("./AboutSectionAnimation"));
const FindUsAnimation = dynamic(() => import("./FindUsAnimation"));
const HeroAnimation = dynamic(() => import("./HeroAnimation"));
const WhySectionAnimation = dynamic(() => import("./WhySectionAnimation"));
// const CozyAnimation = dynamic(() => import("./CozyAnimation"));
const HomeAnimations = () => {
  return (
    <>
      <HeroAnimation />
      <AboutSectionAnimation />

      <WhySectionAnimation />
      {/* signature drink section animation is in @SignatureDrinksSection.tsx because need data API */}
      {/* categories section animation is in @CategoriesSection.tsx because need data API */}
      {/* <CozyAnimation /> */}

      <FindUsAnimation />
    </>
  );
};

export default HomeAnimations;
