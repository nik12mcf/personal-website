import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import { profile } from "@/lib/data";
import Sky from "@/components/mc/Sky";
import Trees from "@/components/mc/Trees";
import Overworld from "@/components/mc/Overworld";
import "./globals.css";

const press = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-press",
  display: "swap",
});

const vt = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vt",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — Overworld`,
  description: `${profile.tagline} (now in blocks)`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${press.variable} ${vt.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:mc-btn"
        >
          Skip to content
        </a>

        {/* Background layers (all pointer-events: none) */}
        <Sky />
        <Trees />

        {/* Content */}
        <div className="relative z-20">{children}</div>

        {/* Grass floor + controllable Steve (foreground overlay) */}
        <Overworld />
      </body>
    </html>
  );
}
