import type { Metadata } from "next";
import { tools } from "@/application/constants/tools";

const tool = tools.find((item) => item.slug === "text-cleaner");

export const metadata: Metadata = {
  title: tool?.name ?? "text-cleaner",
  description: tool?.description,
};

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
