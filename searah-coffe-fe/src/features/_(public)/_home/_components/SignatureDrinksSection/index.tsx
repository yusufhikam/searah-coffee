import dynamic from "next/dynamic";
import ProductPublicApi from "../../model/Product.model";
import ArrowLogoStaticLoop from "./ArrowLogoStaticLoop";
import Link from "next/link";
// import CardSignatureDrink from "./CardSignatureDrink";
// import LogoLoop from "@/components/LogoLoop";

const CardSignatureDrink = dynamic(() => import("./CardSignatureDrink"));
const SignatureDrinksSectionAnimation = dynamic(
  () =>
    import(
      "@/features/_(public)/_home/_animations/SignatureDrinksSectionAnimation"
    ),
);
const SignatureDrinksSection = async () => {
  const signatureDrinks = await ProductPublicApi.getSignatureDrinks();

  return (
    <>
      <section className="signature_section_wrapper relative w-full overflow-hidden bg-gradient-to-b from-black from-55% to-white to-90% text-white">
        {/* <ArrowLogoLoop /> */}
        <ArrowLogoStaticLoop />

        <div className="space-y-5 px-5">
          <h2 className="font-zalandoSansExpanded signature_section_title mt-20 text-5xl font-black sm:text-6xl">
            SIGNATURE DRINKS
          </h2>

          <p className="font-vcNudgeNormal signature_section_title">
            — Nikmati rasa terbaik yang kami pilih dengan hati.
          </p>
        </div>

        <CardSignatureDrink products={signatureDrinks} />

        <div className="signature_section_button z-[1] inline-flex w-full">
          <Link
            href={"/menus"}
            className="font-poppins mx-auto mt-20 mb-40 cursor-pointer rounded-none bg-zinc-950 px-4 py-2 text-center font-medium uppercase ring ring-white hover:bg-zinc-900 hover:ring-0"
          >
            Lihat Semua Menu
          </Link>
        </div>

        <ArrowLogoStaticLoop rotateImages className="invert" />
      </section>

      <SignatureDrinksSectionAnimation signatures={signatureDrinks} />
    </>
  );
};

export default SignatureDrinksSection;
