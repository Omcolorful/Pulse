// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./styles/globals.css"; // ✅ keep your global styles
import Providers from "./providers"; // ✅ RainbowKit/wagmi/Query providers

// ✅ Load Geist fonts and expose CSS variables
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Omcolorful",
  description: "Play, stake, and win.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}