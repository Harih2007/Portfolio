import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/data";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Preloader from "@/components/global/Preloader";
import CursorFollower from "@/components/global/CursorFollower";
import ScrollProgress from "@/components/global/ScrollProgress";
import PillNav from "@/components/global/PillNav";
import Aurora from "@/components/ambient/Aurora";
import "./globals.css";

const clash = localFont({
  src: [
    { path: "./fonts/ClashDisplay-Medium.woff2", weight: "500" },
    { path: "./fonts/ClashDisplay-Semibold.woff2", weight: "600" },
    { path: "./fonts/ClashDisplay-Bold.woff2", weight: "700" },
  ],
  variable: "--font-clash",
  display: "swap",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Hariharan G V — Cybersecurity Engineer & Builder",
  description: site.description,
  openGraph: {
    title: "Hariharan G V — Cybersecurity Engineer & Builder",
    description: site.description,
    url: site.url,
    siteName: "Hariharan G V",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hariharan G V — Cybersecurity Engineer & Builder",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${clash.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body>
        <SmoothScroll>
          <Preloader />
          <ScrollProgress />
          <PillNav />
          <CursorFollower />
          <Aurora />
          {children}
          <div className="grain" aria-hidden="true" />
        </SmoothScroll>
      </body>
    </html>
  );
}
