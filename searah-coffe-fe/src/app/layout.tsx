import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import AppProviders from "@/providers/AppProviders";
import { Toaster } from "@/components/ui/sonner";
import localFont from "next/font/local";
export const vcNudgeNormal = localFont({
  src: [
    {
      path: "/fonts/VCNudgeNormalRegularTrial.otf",
      style: "normal",
      weight: "200",
    },
    {
      path: "/fonts/VCNudgeNormalRegularTrial.otf",
      style: "normal",
      weight: "300",
    },
    {
      path: "/fonts/VCNudgeNormalRegularTrial.otf",
      style: "normal",
      weight: "400",
    },
    {
      path: "/fonts/VCNudgeNormalBoldTrial.otf",
      style: "normal",
      weight: "700",
    },
    {
      path: "/fonts/VCNudgeNormalExtraBoldTrial.otf",
      style: "normal",
      weight: "800",
    },
  ],
  variable: "--font-vcNudgeNormal",
  preload: true,
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const zalandoSansExpanded = localFont({
  src: "/fonts/ZalandoSansExpanded.ttf",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
  preload: true,
  variable: "--font-zalandoSansExpanded",
});

const chatime = localFont({
  src: [
    {
      path: "/fonts/chatime.otf",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-chatime",
  preload: true,
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  fallback: ["system-UI", "sans", "arial"],
});

// const vcNudge = localFont({
//   src: [
//     {
//       path: "/fonts/VCNudgeNormalRegularTrial.otf",
//       weight: "400",
//       style: "normal",
//     },
//     {
//       path: "/fonts/VCNudgeMediumTrial.otf",
//       weight: "500",
//       style: "normal",
//     },
//     {
//       path: "/fonts/VCNudgeSemiBoldTrial.otf",
//       weight: "600",
//       style: "normal",
//     },
//     {
//       path: "/fonts/VCNudgeBoldTrial.otf",
//       weight: "700",
//       style: "normal",
//     },
//     {
//       path: "/fonts/VCNudgeBlackTrial.otf",
//       weight: "900",
//       style: "normal",
//     },
//   ],
//   preload: true,

//   variable: "--font-vcNudge",
//   display: "swap",
// });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  fallback: ["system-UI", "mono"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  fallback: ["system-UI", "sans", "arial"],
});

export const metadata: Metadata = {
  title: {
    default: "Searah Coffee",
    template: "%s | Searah Coffee",
  },
  description:
    "Kami percaya kopi lebih dari sekedar minuman—Ia jadi alasan orang saling bertemu dan berbagi arah. Dengan Searah etiap cangkir menjadi ruang untuk berhenti sejenak, berbagi cerita, dan melangkah bersama.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${zalandoSansExpanded.variable} ${chatime.variable} ${poppins.variable} ${vcNudgeNormal.variable} antialiased`}
      >
        <AppProviders>
          <Toaster />
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
