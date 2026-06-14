"use client";

import Link from "next/link";
import type { Tool } from "@/shared/types";

const toolImages: Record<string, { src: string; alt: string }> = {
  // PDF Tools
  "compress-pdf": {
    src: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=600&h=400&fit=crop&q=80",
    alt: "Stack of documents on a desk",
  },
  "merge-pdf": {
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&q=80",
    alt: "Papers spread across a table",
  },
  "split-pdf": {
    src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=400&fit=crop&q=80",
    alt: "Pencil writing on paper",
  },
  "image-to-pdf": {
    src: "https://images.pexels.com/photos/30350318/pexels-photo-30350318.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Documents and papers stacked",
  },

  // Image Tools
  "compress-image": {
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop&q=80",
    alt: "Camera with printed photographs",
  },
  "resize-image": {
    src: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&h=400&fit=crop&q=80",
    alt: "Screen displaying an image",
  },
  "remove-background": {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=400&fit=crop&q=80",
    alt: "Person against a clean background",
  },
  "color-picker": {
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop&q=80",
    alt: "Color paint swatches on paper",
  },
  "social-media-resizer": {
    src: "https://images.pexels.com/photos/16229745/pexels-photo-16229745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Social media on phone screen",
  },

  // YouTube Tools
  "youtube-thumbnail": {
    src: "https://images.pexels.com/photos/33440446/pexels-photo-33440446.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "YouTube logo on keyboard",
  },
  "youtube-tags": {
    src: "https://images.pexels.com/photos/33440446/pexels-photo-33440446.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "YouTube video tags and keywords",
  },
  "youtube-description": {
    src: "https://images.pexels.com/photos/32141311/pexels-photo-32141311.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "YouTube video page on screen",
  },
  "youtube-playlist-extractor": {
    src: "https://images.pexels.com/photos/33440446/pexels-photo-33440446.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "YouTube playlist interface",
  },
  "youtube-channel-videos": {
    src: "https://images.pexels.com/photos/33440446/pexels-photo-33440446.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "YouTube channel page",
  },
  "youtube-banner": {
    src: "https://images.pexels.com/photos/33440278/pexels-photo-33440278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "YouTube channel banner",
  },

  // Text/Productivity Tools
  "case-converter": {
    src: "https://images.pexels.com/photos/6143822/pexels-photo-6143822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Hands typing on keyboard",
  },
  "password-generator": {
    src: "https://images.pexels.com/photos/2882630/pexels-photo-2882630.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Security key and padlock",
  },
  "text-cleaner": {
    src: "https://images.pexels.com/photos/1420709/pexels-photo-1420709.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Clean minimalist workspace",
  },
  "invoice-generator": {
    src: "https://images.pexels.com/photos/7651555/pexels-photo-7651555.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Business invoice and calculator",
  },

  // AI Tools
  "text-simplifier": {
    src: "https://images.pexels.com/photos/17483868/pexels-photo-17483868.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Abstract AI brain visualization",
  },
  "tone-shifter": {
    src: "https://images.pexels.com/photos/17483868/pexels-photo-17483868.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "AI communication concept",
  },
  "excel-formula-maker": {
    src: "https://images.pexels.com/photos/7983587/pexels-photo-7983587.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Spreadsheet with data",
  },
};

export function ToolCard({ tool }: { tool: Tool }) {
  const image = toolImages[tool.slug];

  return (
    <Link href={tool.href}>
      <div className="glass overflow-hidden transition-all duration-300 group">
        {image && (
          <div className="aspect-[3/2] overflow-hidden">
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
        </div>
      </div>
    </Link>
  );
}
