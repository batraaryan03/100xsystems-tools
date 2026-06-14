import type { Metadata } from "next";
import { seoContent } from "@/application/content/seo-content";

const content = seoContent["remove-background"];

export const metadata: Metadata = {
  title: content.seoTitle,
  description: content.seoDescription,
  keywords: content.keywords,
  openGraph: {
    title: content.seoTitle,
    description: content.seoDescription,
    url: "https://100x.tools/tools/remove-background",
    siteName: "100X Tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content.seoTitle,
    description: content.seoDescription,
  },
  alternates: {
    canonical: "https://100x.tools/tools/remove-background",
  },
};

export default function RemoveBackgroundLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
