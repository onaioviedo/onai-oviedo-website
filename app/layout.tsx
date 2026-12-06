import type { Metadata, Viewport } from "next";
import { Cinzel, Tenor_Sans } from "next/font/google";
import "./globals.css";

// Cinzel (capitals) for the name and key details; Tenor Sans for everything else.
const serif = Cinzel({ weight: ["400"], subsets: ["latin"], variable: "--font-serif" });
const sans = Tenor_Sans({ weight: "400", subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "Onai Oviedo — Model, Barcelona",
  description: "Onai Oviedo, model based in Barcelona. Book, digitals, measurements and booking contact.",
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    title: "Onai Oviedo — Model, Barcelona",
    description: "Book, digitals, measurements and comp card.",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#121212" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
