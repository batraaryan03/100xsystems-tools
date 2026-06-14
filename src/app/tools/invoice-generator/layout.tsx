import type { Metadata } from "next";
import { seoContent } from "@/application/content/seo-content";

const content = seoContent["invoice-generator"];

export const metadata: Metadata = {
  title: content?.seoTitle ?? "invoice generator — 100X Tools",
  description: content?.seoDescription ?? "",
  keywords: content?.keywords ?? [],
  openGraph: {
    title: content?.seoTitle ?? "invoice generator — 100X Tools",
    description: content?.seoDescription ?? "",
    url: "https://100x.tools/tools/invoice-generator",
    siteName: "100X Tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content?.seoTitle ?? "invoice generator — 100X Tools",
    description: content?.seoDescription ?? "",
  },
  alternates: {
    canonical: "https://100x.tools/tools/invoice-generator",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
