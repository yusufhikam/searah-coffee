"use client";
import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger, SplitText } from "gsap/all";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import Preloader from "./Preloader";
import RevealPreloaderAnimation from "@/lib/gsap/PreloaderAnimation";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

type Props = {
  children: React.ReactNode;
};
function ScrollSmootherProvider({ children }: Props) {
  const pathname = usePathname();
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  const [isReady, setIsReady] = useState<boolean>(false);

  useGSAP(() => {
    if (!wrapperRef.current || !contentRef.current || !isReady) return;

    // disable ScrollSmoother on menus page
    if (pathname.includes("menus")) return;

    ScrollTrigger.clearScrollMemory("manual");

    ScrollTrigger.normalizeScroll(false);
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });

    const isSmoothMobile = window.innerWidth > 768 ? 3 : 1.2;

    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: isSmoothMobile,
      effects: true,
      // normalizeScroll: false,
      // ignoreMobileResize: true,
      smoothTouch: 1,
      ease: "expo",
      // preventDefault: true,
    });

    // to expose smoother instance globally
    // window.smoother = smoother;

    // scrolltrigger / smoother forget

    smoother.refresh();
    ScrollTrigger.refresh();

    smoother.scrollTo(0, false);
    // smoother.scrollTop(0);
    window.scrollTo(0, 0);

    return () => {
      smoother.kill();
      ScrollTrigger.getAll().forEach((instance) => instance.kill());
      // clearTimeout(refresher);
    };
  }, [pathname, isReady]);

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div
        id="smooth-content"
        //  key={pathname}
        ref={contentRef}
      >
        {!isReady && (
          <>
            <Preloader />
            <RevealPreloaderAnimation onComplete={() => setIsReady(true)} />
          </>
        )}

        {isReady && children}
      </div>
    </div>
  );
}

export default ScrollSmootherProvider;
