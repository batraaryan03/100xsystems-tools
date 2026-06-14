"use client";

import Link from "next/link";
import type { Tool } from "@/shared/types";
import { tools } from "@/application/constants/tools";

interface ToolPageLayoutProps {
  tool: Tool;
  children: React.ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const relatedTools = tool.relatedSlugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter(Boolean) as Tool[];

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

        {relatedTools.length > 0 && (
          <aside>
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
          </aside>
        )}
      </div>
    </div>
  );
}
