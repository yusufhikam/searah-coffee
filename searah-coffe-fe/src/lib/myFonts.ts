import localFont from "next/font/local";

export const vcNudgeNormal = localFont({
  src: [
    {
      path: "../../public/fonts/VCNudgeNormalRegularTrial.otf",
      style: "normal",
      weight: "400",
    },
  ],
  variable: "--font-vcNudgeNormal",
  preload: true,
  display: "swap",
});
