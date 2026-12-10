import type { Metadata } from "next";
import { tools } from "@/application/constants/tools";

const tool = tools.find((item) => item.slug === "merge-pdf");

export const metadata: Metadata = {
  title: tool?.name ?? "merge-pdf",
  description: tool?.description,
};

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
