"use client";

import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

import { LenisRef, ReactLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Preloader from "../gsap/Preloader";
import RevealPreloaderAnimation from "../gsap/PreloaderAnimation";
import { useGSAP } from "@gsap/react";

type ScrollSmootherLenisProps = {
  children: React.ReactNode;
};

export default function ScrollSmootherLenis({
  children,
}: ScrollSmootherLenisProps) {
  const pathname = usePathname();
  // register gsap plugins
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const lenisRef = useRef<LenisRef>(null);

  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    // if use GSAP
    const update = (timer: number) => {
      lenisRef?.current?.lenis?.raf(timer * 1000);
      ScrollTrigger.update();
    };

    gsap.ticker.add(update);

    // gsap.ticker.fps(60);

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  useGSAP(() => {
    if (!isReady) return;

    ScrollTrigger.config({
      ignoreMobileResize: true,
    });

    // scroll to top on route change and immediate is for immediate scrolling
    lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);

    ScrollTrigger.refresh();

    ScrollTrigger.clearScrollMemory("manual");

    ScrollTrigger.normalizeScroll(false);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [pathname]);

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false, // if use GSAP then set to false
        lerp: 0.03,
        // duration: 1.5,
        syncTouch: true,
        overscroll: true,
        allowNestedScroll: true,
      }}
      ref={lenisRef}
    >
      {!isReady && (
        <>
          <Preloader />
          <RevealPreloaderAnimation onComplete={() => setIsReady(true)} />
        </>
      )}

      {isReady && children}
    </ReactLenis>
  );
}
