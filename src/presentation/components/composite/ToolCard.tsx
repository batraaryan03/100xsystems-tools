"use client";

import Link from "next/link";
import type { Tool } from "@/shared/types";

const toolImages: Record<string, string> = {
  "compress-pdf": "https://images.unsplash.com/photo-1569513601276-6a7bb2237cf4?w=600&h=400&fit=crop&q=80",
  "merge-pdf": "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=600&h=400&fit=crop&q=80",
  "split-pdf": "https://images.unsplash.com/photo-1606327054536-e37e655d4f4a?w=600&h=400&fit=crop&q=80",
  "compress-image": "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=600&h=400&fit=crop&q=80",
  "resize-image": "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=400&fit=crop&q=80",
  "remove-background": "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=400&fit=crop&q=80",
  "color-picker": "https://images.unsplash.com/photo-1516724562728-afc824a36e84?w=600&h=400&fit=crop&q=80",
};

const toolAttributions: Record<string, string> = {
  "compress-pdf": "Kelly Sikkema",
  "merge-pdf": "Bench Accounting",
  "split-pdf": "Paico Oficial",
  "compress-image": "NordWood Themes",
  "resize-image": "Andrew Hutchings",
  "remove-background": "Steve A Johnson",
  "color-picker": "Robert Shunev",
};

export function ToolCard({ tool }: { tool: Tool }) {
  const image = toolImages[tool.slug];
  const photographer = toolAttributions[tool.slug];

  return (
    <Link href={tool.href}>
      <div className="group border border-border hover:border-foreground/30 transition-colors">
        {image && (
          <div className="aspect-[3/2] overflow-hidden bg-muted">
            <img
              src={image}
              alt={tool.name}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              loading="lazy"
            />
          </div>
        )}
        <div className="p-4">
          <h3 className="text-sm font-medium">{tool.name}</h3>
          <p className="text-xs text-muted-foreground mt-1">{tool.description}</p>
          {photographer && (
            <p className="text-[10px] text-muted-foreground/50 mt-2">
              {photographer} / Unsplash
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
