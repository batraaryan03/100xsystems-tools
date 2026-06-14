"use client";

import Link from "next/link";
import type { Tool } from "@/shared/types";

const toolImages: Record<string, { src: string; alt: string; credit: string }> = {
  "compress-pdf": {
    src: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=600&h=400&fit=crop&q=80",
    alt: "Stack of documents on a desk",
    credit: "Mikhail Vasilyev",
  },
  "merge-pdf": {
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&q=80",
    alt: "Papers spread across a table",
    credit: "Carlos Muza",
  },
  "split-pdf": {
    src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=400&fit=crop&q=80",
    alt: "Pencil writing on paper",
    credit: "Alejandro Escamilla",
  },
  "compress-image": {
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop&q=80",
    alt: "Camera with printed photographs",
    credit: "Darius Bashar",
  },
  "resize-image": {
    src: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&h=400&fit=crop&q=80",
    alt: "Screen displaying an image",
    credit: "Caio Resende",
  },
  "remove-background": {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=400&fit=crop&q=80",
    alt: "Person against a clean background",
    credit: "Aiony Haust",
  },
  "color-picker": {
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop&q=80",
    alt: "Color paint swatches on paper",
    credit: "Kobby Mendez",
  },
};

export function ToolCard({ tool }: { tool: Tool }) {
  const image = toolImages[tool.slug];

  return (
    <Link href={tool.href}>
      <div className="group border border-border hover:border-foreground/30 transition-colors">
        {image && (
          <div className="aspect-[3/2] overflow-hidden bg-muted">
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              loading="lazy"
            />
          </div>
        )}
        <div className="p-5">
          <h3 className="text-base font-medium">{tool.name}</h3>
          <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{tool.description}</p>
          {image && (
            <p className="text-xs text-muted-foreground/50 mt-3">
              {image.credit} / Unsplash
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
