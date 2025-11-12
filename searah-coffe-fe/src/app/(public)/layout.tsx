import dynamic from "next/dynamic";

import "./menus/menus.css";
import ScrollSmootherLenis from "@/lib/lenis/ScrollSmootherLenis";
// import PageTransition from "@/lib/gsap/PageTransition";

const Footer = dynamic(() => import("@/components/common/Footer"));
const Navbar = dynamic(() => import("@/components/common/Navbar"));

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ScrollSmootherLenis>
        {/* <PageTransition> */}
        <Navbar />
        {children}
        <Footer />
        {/* </PageTransition> */}
      </ScrollSmootherLenis>
    </>
  );
}
