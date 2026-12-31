import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./motion.css";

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
  title: "Hariharan G V — Portfolio © 2026",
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
            __html:
              "try{document.documentElement.classList.toggle('dark',localStorage.theme==='dark')}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
