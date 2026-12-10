import Link from "next/link";
import type { Tool } from "@/shared/types";
import { tools } from "@/application/constants/tools";

interface ToolPageLayoutProps {
  tool: Tool;
  children: React.ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const relatedTools = tool.relatedSlugs
    .map((slug) => tools.find((item) => item.slug === slug))
    .filter(Boolean) as Tool[];

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <nav className="mb-8 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="transition-colors hover:text-foreground">
          All tools
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-foreground">{tool.name}</span>
      </nav>

      <header className="max-w-2xl">
        <h1 className="text-3xl font-normal tracking-tight sm:text-4xl">{tool.name}</h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {tool.description}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0">{children}</div>

        <aside className="space-y-8 text-sm">
          {relatedTools.length > 0 && (
            <div>
              <p className="font-medium">Related</p>
              <ul className="mt-3 space-y-2">
                {relatedTools.map((related) => (
                  <li key={related.slug}>
                    <Link
                      href={related.href}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {related.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-border pt-5 leading-relaxed text-muted-foreground">
            <p>
              This tool runs in your browser. Files stay on this device.
            </p>
            <Link
              href="/engineering"
              className="mt-2 inline-block underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
            >
              How it works
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
