import type { Metadata } from "next";
import { site } from "@/lib/data";
import localFont from "next/font/local";
import "./globals.css";
import "./motion.css";
import "./voyage.css";
import "./folio.css";
import "./finish.css";
import "./journey.css";
import "./sketchbook.css";
import "./refinement.css";

const clash = localFont({
  src: [
    { path: "./fonts/ClashDisplay-Semibold.woff2", weight: "600" },
    { path: "./fonts/ClashDisplay-Bold.woff2", weight: "700" },
  ],
  variable: "--display",
});
const script = localFont({
  src: "./fonts/caveat-latin-600-normal.woff2",
  variable: "--script",
});
const address = new URL(site.url);
const description =
  "Follow the straw hat through Hariharan G V’s sketchbook of cybersecurity research, AI projects and hackathons.";
const shareTitle = "Hari — A builder’s sketchbook";
export const metadata: Metadata = {
  metadataBase: address,
  title: "Hari",
  applicationName: "Hari",
  authors: [{ name: site.name, url: address }],
  description,
  alternates: { canonical: address },
  openGraph: {
    type: "website",
    url: address,
    siteName: "Hari",
    title: shareTitle,
    description,
  },
  twitter: { card: "summary_large_image", title: shareTitle, description },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={clash.variable + " " + script.variable}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfilePage",
              url: address.href,
              mainEntity: {
                "@type": "Person",
                name: site.name,
                alternateName: "Hari",
                url: address.href,
                image: new URL("/assets/hero-sketchy-strawhat.webp", address)
                  .href,
                sameAs: [
                  "https://github.com/Harih2007",
                  "https://www.linkedin.com/in/hariharan-g-v/",
                ],
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.classList.toggle('dark',localStorage.theme==='dark')}catch{}
try{if(location.pathname==='/'&&!location.hash&&!scrollY&&!sessionStorage.hariOpening&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 sessionStorage.hariOpening='1';
 const html=document.documentElement,events=['wheel','keydown','touchstart','pointerdown','scroll'];
 html.classList.add('opening');
 const stop=()=>{html.classList.remove('opening');events.forEach(type=>window.removeEventListener(type,stop))};
 events.forEach(type=>window.addEventListener(type,stop,{passive:true}));
 setTimeout(stop,1220)
}}catch{}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
