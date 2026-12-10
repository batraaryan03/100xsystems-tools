import type { Metadata } from "next";
import { tools } from "@/application/constants/tools";

const tool = tools.find((item) => item.slug === "youtube-channel-videos");

export const metadata: Metadata = {
  title: tool?.name ?? "youtube-channel-videos",
  description: tool?.description,
};

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
