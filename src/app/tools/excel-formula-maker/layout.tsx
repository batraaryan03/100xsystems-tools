import type { Metadata } from "next";
import { seoContent } from "@/application/content/seo-content";

const content = seoContent["excel-formula-maker"];

export const metadata: Metadata = {
  title: content?.seoTitle ?? "excel formula maker — 100X Tools",
  description: content?.seoDescription ?? "",
  keywords: content?.keywords ?? [],
  openGraph: {
    title: content?.seoTitle ?? "excel formula maker — 100X Tools",
    description: content?.seoDescription ?? "",
    url: "https://100x.tools/tools/excel-formula-maker",
    siteName: "100X Tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content?.seoTitle ?? "excel formula maker — 100X Tools",
    description: content?.seoDescription ?? "",
  },
  alternates: {
    canonical: "https://100x.tools/tools/excel-formula-maker",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
