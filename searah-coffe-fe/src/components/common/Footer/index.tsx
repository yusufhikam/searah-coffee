import { navLinks } from "@/lib/utils";
import { Facebook, Instagram, Phone } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const ScrollerLink = dynamic(() => import("@/components/ScrollerLink"));

export default function Footer() {
  return (
    <footer className="flex flex-col justify-between bg-zinc-950 px-5 pt-20 text-white sm:h-[80dvh]">
      <section className="flex h-full flex-col items-start justify-between gap-10 sm:flex-row">
        <div className="footer_section_brand mb-10 h-full space-y-20 sm:mb-0 sm:w-1/2 sm:border-r">
          <Image
            src="/images/logo/Logo.png"
            alt="logo"
            width={400}
            height={400}
            className="h-[100px] w-auto object-cover"
          />

          <h2 className="font-vcNudgeNormal text-xl/relaxed font-semibold tracking-wider sm:w-2/3">
            Ruang singgah untuk kopi, cerita, dan ide yang bertemu di satu arah
            — karena setiap perjalanan butuh jeda yang hangat.
          </h2>
        </div>

        <section className="mb-20 flex w-full flex-col items-start justify-between gap-10 sm:mb-0 sm:w-1/2 sm:flex-row">
          {/* navlinks */}
          <div className="font-zalandoSansExpanded w-full space-y-2 font-bold sm:w-1/2">
            {navLinks.map((link, idx) => (
              <ScrollerLink
                key={idx}
                href={link.href}
                title={link.name}
                fontSize="sm"
                // arrowHeight={15}
                arrowWidth={15}
                arrowColor="white"
                itemAlign="between"
                linkHeight={10}
                positionArrow="static"
                className="py-0"
              />
            ))}
          </div>

          {/* CONTACT */}

          <div className="">
            <h2 className="mb-5 text-xl font-bold uppercase">Contact Us On</h2>

            <div className="flex items-center justify-start gap-5 sm:justify-end">
              <Link href={"#"}>
                <Instagram color="#fff" />
              </Link>
              <Link href={"#"}>
                <Facebook className="rounded-sm bg-white" color="black" />
              </Link>
              <Link href={"#"}>
                <Phone className="rounded-sm bg-white p-0.5" color="black" />
              </Link>
            </div>
          </div>
        </section>
      </section>

      <section className="flex flex-col items-center justify-between gap-4 border-t py-5 uppercase sm:flex-row">
        <h4 className="order-last sm:order-first">
          {" "}
          © 2025 Searah Coffee. All rights reserved
        </h4>
        <h4>Jakarta Selatan, Indonesia.</h4>
      </section>
    </footer>
  );
}
