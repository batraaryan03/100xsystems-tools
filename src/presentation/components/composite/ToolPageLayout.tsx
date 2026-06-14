"use client";

import Link from "next/link";
import type { Tool } from "@/shared/types";
import { tools } from "@/application/constants/tools";

const toolHowItWorks: Record<string, string[]> = {
  "compress-pdf": [
    "Select or drag your PDF file into the upload area.",
    "Choose a compression level: Lossless, Balanced, or Maximum.",
    "Click compress. The tool analyzes your PDF and applies the best strategy.",
    "Download your compressed PDF. Typical reduction is 30-70%.",
  ],
  "merge-pdf": [
    "Drop two or more PDF files into the upload area.",
    "Files are listed in order. Remove any you don't need.",
    "Click merge. All pages combine into a single PDF.",
  ],
  "split-pdf": [
    "Upload your PDF. The tool shows the total page count.",
    "Enter pages to extract: commas for individual (1,3,5) or dashes for ranges (1-8).",
    "Click extract. A new PDF with only those pages is generated.",
  ],
  "compress-image": [
    "Upload a JPEG, PNG, or WebP image.",
    "Adjust settings: target size, resolution, quality, and output format.",
    "Click compress. Download your optimized image.",
  ],
  "resize-image": [
    "Upload an image and enter the target width and height in pixels.",
    "The tool scales the image to your exact dimensions.",
    "Download the resized image.",
  ],
  "remove-background": [
    "Upload a photo with a clear subject (person, object, product).",
    "The AI model analyzes the image and identifies the foreground.",
    "A transparent PNG is generated. Download it for your designs.",
  ],
  "color-picker": [
    "Upload any image — a photo, screenshot, or design file.",
    "Click anywhere on the image to pick that exact color.",
    "Copy the hex or RGB value to your clipboard.",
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/"
        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        ← All Tools
      </Link>

      <div className="mt-8 mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">{tool.name}</h1>
        <p className="text-base text-muted-foreground mt-2 max-w-xl leading-relaxed">
          {tool.description}
        </p>
      </div>

      {/* Feature badges */}
      <div className="flex flex-wrap gap-3 mb-8">
        {["100% browser-based", "No upload required", "Free forever", "Fast processing"].map((badge) => (
          <span
            key={badge}
            className="px-3 py-1 text-xs border border-border text-muted-foreground"
          >
            {badge}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10">
        <div>{children}</div>

        <aside className="space-y-8">
          {steps.length > 0 && (
            <div>
              <p className="text-sm font-semibold mb-3">How it works</p>
              <ol className="space-y-3">
                {steps.map((step, i) => (
                  <li key={i} className="text-sm text-muted-foreground leading-relaxed flex gap-3">
                    <span className="text-border font-mono text-xs mt-0.5 shrink-0">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {relatedTools.length > 0 && (
            <div>
              <p className="text-sm font-semibold mb-3">Related tools</p>
              <ul className="space-y-2">
                {relatedTools.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={t.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-border pt-6">
            <p className="text-xs text-muted-foreground leading-relaxed">
              All processing happens in your browser.
              Your files are never uploaded to any server.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
