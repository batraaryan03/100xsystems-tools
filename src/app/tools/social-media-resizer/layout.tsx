import type { Metadata } from "next";
import { tools } from "@/application/constants/tools";

const tool = tools.find((item) => item.slug === "social-media-resizer");

export const metadata: Metadata = {
  title: tool?.name ?? "social-media-resizer",
  description: tool?.description,
};

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
