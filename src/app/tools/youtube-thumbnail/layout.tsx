import type { Metadata } from "next";
import { tools } from "@/application/constants/tools";

const tool = tools.find((item) => item.slug === "youtube-thumbnail");

export const metadata: Metadata = {
  title: tool?.name ?? "youtube-thumbnail",
  description: tool?.description,
};

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
