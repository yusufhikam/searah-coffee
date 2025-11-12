import CircleCursor from "@/components/CircleCursor";
// import LogoLoop from "@/components/LogoLoop";
// import ArrowLogoLoop from "@/features/_(public)/_home/_components/SignatureDrinksSection/ArrowLogoLoop";
import ArrowLogoStaticLoop from "@/features/_(public)/_home/_components/SignatureDrinksSection/ArrowLogoStaticLoop";
import LoginForm from "@/features/auth/login/_components/LoginForm";
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  // const positions = [
  //   "top-0 inset-x-0",
  //   "left-0 rotate-90",
  //   "bottom-0 inset-x-0",
  //   "right-0 rotate-90",
  // ];

  return (
    <main className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-zinc-950">
      {/* top */}

      <CircleCursor />
      <div className="absolute left-1/2 z-[2] -translate-x-1/2 rotate-45">
        <ArrowLogoStaticLoop
          className="mix-blend-difference drop-shadow-2xl drop-shadow-black"
          animateScroll
          direction="right"
          rotateImages
          speed={100}
          logoWidth={70}
        />
        {/* <LogoLoop logos={Logos} /> */}
      </div>
      <div className="absolute left-1/2 z-[2] -translate-x-1/2 -rotate-45">
        <ArrowLogoStaticLoop
          className="dropsh mix-blend-difference"
          animateScroll
          direction="left"
          speed={100}
          logoWidth={70}
        />
        {/* <LogoLoop logos={Logos} /> */}
      </div>

      <div className="z-[2] m-auto flex h-3/4 w-11/12 flex-col items-center justify-start gap-5 overflow-hidden rounded-md bg-white/50 px-5 shadow-2xl shadow-black backdrop-blur-xl sm:w-1/2">
        <div className="flex w-full flex-col items-center justify-center">
          <Link
            href={"/"}
            className="relative m-auto h-20 w-[500px]"
            scroll={false}
          >
            <Image
              src={"/images/logo/Logo.png"}
              alt="logo"
              fill
              sizes="(min-width:768px) 100vw, 33vw"
              className="m-auto object-contain transition-all duration-300 ease-in-out hover:invert sm:h-30"
            />
          </Link>

          <hr className="w-full" />
        </div>

        <div className="font-vcNudgeNormal h-full w-full space-y-5">
          <div className="self-start">
            <h3 className="text-center font-bold uppercase">Welcome Back</h3>
            <p className="text-center">Please sign in to your account.</p>
          </div>

          <LoginForm />
        </div>
      </div>
    </main>
  );
}

// const Logos = [
//   {
//     src: "/images/logo/Logo_arrow.png",
//     alt: `logo`,
//     width: 48,
//     height: 48,
//   },
//   {
//     src: "/images/logo/Logo_arrow.png",
//     alt: `logo`,
//     width: 48,
//     height: 48,
//   },
//   {
//     src: "/images/logo/Logo_arrow.png",
//     alt: `logo`,
//     width: 48,
//     height: 48,
//   },
//   {
//     src: "/images/logo/Logo_arrow.png",
//     alt: `logo`,
//     width: 48,
//     height: 48,
//   },
//   {
//     src: "/images/logo/Logo_arrow.png",
//     alt: `logo`,
//     width: 48,
//     height: 48,
//   },
// ];
