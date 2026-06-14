"use client";

import Link from "next/link";
import type { Tool } from "@/shared/types";
import { tools } from "@/application/constants/tools";

const toolHowItWorks: Record<string, string[]> = {
  "compress-pdf": [
    "Select or drag your PDF file into the upload area.",
    "Click compress. The tool analyzes your PDF and applies lossless optimization, then re-encodes images at a lower quality if needed.",
    "Download your compressed PDF. Typical reduction is 30-70% for image-heavy documents.",
  ],
  "merge-pdf": [
    "Drop two or more PDF files into the upload area.",
    "Files are listed in the order they will be merged. Remove any you don't need.",
    "Click merge. The tool combines all pages into a single PDF and downloads it.",
  ],
  "split-pdf": [
    "Upload your PDF. The tool reads it and shows the total page count.",
    "Enter the pages you want to extract. Use commas for individual pages (1,3,5) or dashes for ranges (1-8).",
    "Click extract. A new PDF containing only those pages is generated and downloaded.",
  ],
  "compress-image": [
    "Upload a JPEG, PNG, or WebP image.",
    "The tool reduces file size by optimizing compression and scaling down if the image is larger than 1920px.",
    "Download your compressed image. Most images reduce by 50-80% with no visible quality loss.",
  ],
  "resize-image": [
    "Upload an image and enter the target width and height in pixels.",
    "The tool scales the image to your exact dimensions using canvas rendering.",
    "Download the resized image. Useful for profile photos, thumbnails, or web assets.",
  ],
  "remove-background": [
    "Upload a photo with a clear subject (person, object, product).",
    "The AI model analyzes the image and identifies the foreground subject.",
    "A transparent PNG is generated with the background removed. Download it for use in designs, presentations, or profiles.",
  ],
  "color-picker": [
    "Upload any image — a photo, screenshot, or design file.",
    "Click anywhere on the image to pick that exact color.",
    "The hex and RGB values are shown. Click copy to save the color code to your clipboard.",
  ],
};

interface ToolPageLayoutProps {
  tool: Tool;
  children: React.ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const relatedTools = tool.relatedSlugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter(Boolean) as Tool[];

  const steps = toolHowItWorks[tool.slug] || [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/"
        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        ← All Tools
      </Link>

      <div className="mt-6 mb-8">
        <h1 className="text-xl font-medium">{tool.name}</h1>
        <p className="text-sm text-muted-foreground mt-1">{tool.description}</p>
        <p className="text-xs text-muted-foreground mt-2">
          Runs in your browser. Nothing is uploaded.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_200px] gap-8">
        <div>{children}</div>

        <aside className="space-y-6">
          {steps.length > 0 && (
            <div>
              <p className="text-xs font-medium mb-2">How it works</p>
              <ol className="space-y-2">
                {steps.map((step, i) => (
                  <li key={i} className="text-xs text-muted-foreground leading-relaxed">
                    <span className="text-foreground/40">{i + 1}.</span> {step}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {relatedTools.length > 0 && (
            <div>
              <p className="text-xs font-medium mb-2">Related</p>
              <ul className="space-y-1.5">
                {relatedTools.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={t.href}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
