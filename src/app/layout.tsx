import type { Metadata } from "next";
import { Manrope, Space_Grotesk, EB_Garamond } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

// Techy display face with quirky, rounded, non-uniform letterforms —
// swapped in after Orbitron, Zen Dots, and Chakra Petch all read as too
// square/blocky for this name. A licensed/custom font would match closer
// if you ever want to go further than what Google Fonts offers.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-display",
});

// Serif for poems (see the "poem" block type in projects.ts).
const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-poem",
});

// Deploy test — confirming the GitHub -> Vercel webhook is delivering
// again after a push earlier didn't trigger a build. Safe to remove.
const title = "Riley Byers — Portfolio";
const description =
  "Portfolio of Riley Byers — software, design, games, research, and writing.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-chi-pink-cb0ctjjaan.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    images: ["/og-image.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable} ${ebGaramond.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
