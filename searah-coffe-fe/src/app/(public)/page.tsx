import AboutSection from "@/features/_(public)/_home/_components/AboutSection";
import CategorySectionSkeleton from "@/features/_(public)/_home/_components/CategoriesSection/CategorySectionSkeleton";
import HeroSection from "@/features/_(public)/_home/_components/HeroSection";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const HomeAnimations = dynamic(
  () => import("@/features/_(public)/_home/_animations/index"),
);

const SignatureDrinksSection = dynamic(
  () => import("@/features/_(public)/_home/_components/SignatureDrinksSection"),
);

const CozySection = dynamic(
  () => import("@/features/_(public)/_home/_components/CozySection/index"),
);

const CategoriesSection = dynamic(
  () =>
    import("@/features/_(public)/_home/_components/CategoriesSection/index"),
);

const FoundedYourCozy = dynamic(
  () => import("@/features/_(public)/_home/_components/FoundedYourCozy"),
);

const WhySearahSection = dynamic(
  () => import("@/features/_(public)/_home/_components/WhySection/index"),
);

const FindUsSection = dynamic(
  () => import("@/features/_(public)/_home/_components/FindUsSection"),
);

export default function Home() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <AboutSection />

      <WhySearahSection />

      <Suspense
        fallback={
          <div className="mb-20 inline-flex w-full">
            <div className="m-auto h-80 w-11/12 animate-pulse items-center justify-center rounded-lg bg-zinc-500 py-5" />
          </div>
        }
      >
        <SignatureDrinksSection />
      </Suspense>

      <Suspense fallback={<CategorySectionSkeleton />}>
        <CategoriesSection />
      </Suspense>

      <Suspense fallback={<p>Loading cozy section...</p>}>
        <CozySection />
      </Suspense>

      <FoundedYourCozy />

      <FindUsSection />

      <HomeAnimations />
    </main>
  );
}
