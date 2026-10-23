import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
// @ts-expect-error - Next.js resolves global CSS side-effect imports.
import "./globals.css";
import { site } from "@/config/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });

export const metadata: Metadata = {
  title: `${site.event.title} | ${site.name}`,
  description:
    "A practical, free introduction to AI-assisted web development for girls and women in The Gambia, presented by HackathonGirls.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-sun focus:px-4 focus:py-2">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
