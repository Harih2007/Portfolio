import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./motion.css";
import "./voyage.css";
import "./folio.css";
import "./finish.css";
import "./journey.css";
import "./sketchbook.css";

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
export const metadata: Metadata = {
  metadataBase: new URL("https://hariharan-gv.vercel.app"),
  title: "Hariharan G V — Cybersecurity, Polyglot & AI Builder",
  openGraph: {
    type: "website",
    siteName: "Hariharan G V",
    title: "Hariharan G V — Portfolio",
    description: "Projects, CVE findings and the journey behind them.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hariharan G V — Portfolio",
    description: "Cybersecurity • Polyglot • AI Builder",
  },
  description:
    "Cybersecurity, CVE research and AI projects by Hariharan G V, a third-year student at SRMIST Ramapuram.",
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
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.classList.toggle('dark',localStorage.theme==='dark')}catch{}
try{if(location.pathname==='/'&&!location.hash&&!scrollY&&!sessionStorage.hariOpening&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 sessionStorage.hariOpening='1';
 const html=document.documentElement,events=['wheel','keydown','touchstart','pointerdown','scroll'];
 html.classList.add('opening');
 const stop=()=>{html.classList.remove('opening');events.forEach(type=>window.removeEventListener(type,stop))};
 events.forEach(type=>window.addEventListener(type,stop,{passive:true}));
 setTimeout(stop,1450)
}}catch{}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
