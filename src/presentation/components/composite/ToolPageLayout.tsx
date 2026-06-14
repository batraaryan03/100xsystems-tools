"use client";

import Link from "next/link";
import type { Tool } from "@/shared/types";
import { tools } from "@/application/constants/tools";
import { seoContent } from "@/application/content/seo-content";
import { SeoContent } from "./SeoContent";
import { JsonLd } from "./JsonLd";

interface ToolPageLayoutProps {
  tool: Tool;
  children: React.ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const relatedTools = tool.relatedSlugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter(Boolean) as Tool[];

  const content = seoContent[tool.slug];
  const steps = content?.howItWorks || [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <JsonLd content={content!} toolName={tool.name} slug={tool.slug} />

      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{tool.name}</span>
      </nav>

      <div className="mb-10">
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
                {steps.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground leading-relaxed flex gap-3">
                    <span className="text-border font-mono text-xs mt-0.5 shrink-0">{i + 1}.</span>
                    <span>{item.step}</span>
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

      {/* SEO Content */}
      {content && <SeoContent content={content} toolName={tool.name} />}
    </div>
  );
}
