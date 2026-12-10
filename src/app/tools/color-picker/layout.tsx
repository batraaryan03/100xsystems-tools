import type { Metadata } from "next";
import { tools } from "@/application/constants/tools";

const tool = tools.find((item) => item.slug === "color-picker");

export const metadata: Metadata = {
  title: tool?.name ?? "color-picker",
  description: tool?.description,
};

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
