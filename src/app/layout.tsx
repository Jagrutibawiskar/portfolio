import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionRoot } from "@/components/motion";
import { site } from "@/lib/site";
import "./globals.css";

const host = Host_Grotesk({ subsets: ["latin"], variable: "--font-host" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | AI Engineer for voice agents and automation`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#06121f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={host.variable}>
      <body>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="translate"],[style*="clip-path"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <a href="#main" className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-sun px-5 py-3 font-semibold text-ink focus:translate-y-0">
          Skip to content
        </a>
        <div className="halftone" />
        <MotionRoot>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
