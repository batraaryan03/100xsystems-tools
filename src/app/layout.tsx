import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { Navbar } from "@/presentation/components/layout/Navbar";
import { Footer } from "@/presentation/components/layout/Footer";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tools.aryanbatras.com"),
  title: {
    default: "Browser Tools — Aryan Batra",
    template: "%s — Browser Tools",
  },
  description:
    "PDF, image, text, and YouTube utilities that run in your browser, plus small language models that run on your device.",
  openGraph: {
    type: "website",
    siteName: "Browser Tools",
    url: "https://tools.aryanbatras.com",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#f4f2ed",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={instrument.variable}>
      <body className="flex min-h-dvh flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
