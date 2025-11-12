import type { ScrollSmoother } from "gsap/all";

declare global {
  interface Window {
    smoother?: ScrollSmoother.Vars & ScrollSmoother;
  }
}

export {};
