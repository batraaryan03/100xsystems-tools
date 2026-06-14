import type { Metadata } from "next";
import { seoContent } from "@/application/content/seo-content";

const content = seoContent["compress-image"];

export const metadata: Metadata = {
  title: content.seoTitle,
  description: content.seoDescription,
  keywords: content.keywords,
  openGraph: {
    title: content.seoTitle,
    description: content.seoDescription,
    url: "https://100x.tools/tools/compress-image",
    siteName: "100X Tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content.seoTitle,
    description: content.seoDescription,
  },
  alternates: {
    canonical: "https://100x.tools/tools/compress-image",
  },
};

export default function CompressImageLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
