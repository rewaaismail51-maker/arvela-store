import type { Metadata } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  Inter,
} from "next/font/google";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SplashIntro } from "@/components/layout/SplashIntro";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Arvela — Organic Skincare & Skin Intelligence",
    template: "%s | Arvela",
  },
  description:
    "Quiet luxury skincare crafted with clinical intelligence. Build your personalized AM/PM routine with automated ingredient conflict protection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${cormorant.variable} ${inter.variable} ${amiri.variable} ${ibmArabic.variable}`}
    >
      <body className="min-h-screen bg-beige font-sans text-espresso antialiased selection:bg-espresso selection:text-cream">
        <SplashIntro />
        <Header />
        <main className="min-h-[80vh]">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}