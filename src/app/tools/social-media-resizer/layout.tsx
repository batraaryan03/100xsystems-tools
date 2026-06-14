import type { Metadata } from "next";
import { seoContent } from "@/application/content/seo-content";

const content = seoContent["social-media-resizer"];

export const metadata: Metadata = {
  title: content?.seoTitle ?? "social media resizer — 100X Tools",
  description: content?.seoDescription ?? "",
  keywords: content?.keywords ?? [],
  openGraph: {
    title: content?.seoTitle ?? "social media resizer — 100X Tools",
    description: content?.seoDescription ?? "",
    url: "https://100x.tools/tools/social-media-resizer",
    siteName: "100X Tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content?.seoTitle ?? "social media resizer — 100X Tools",
    description: content?.seoDescription ?? "",
  },
  alternates: {
    canonical: "https://100x.tools/tools/social-media-resizer",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
