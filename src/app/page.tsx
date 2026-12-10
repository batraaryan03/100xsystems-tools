import Link from "next/link";
import { tools } from "@/application/constants/tools";

const groups = [
  {
    label: "PDF",
    note: "Read, split, merge, and rebuild documents in the tab.",
    slugs: ["compress-pdf", "merge-pdf", "split-pdf", "image-to-pdf"],
  },
  {
    label: "Images",
    note: "Canvas work for size, dimensions, colour, and cutouts.",
    slugs: ["compress-image", "resize-image", "remove-background", "color-picker", "social-media-resizer"],
  },
  {
    label: "YouTube",
    note: "Public metadata, read directly from the page.",
    slugs: [
      "youtube-thumbnail",
      "youtube-tags",
      "youtube-description",
      "youtube-playlist-extractor",
      "youtube-channel-videos",
      "youtube-banner",
    ],
  },
  {
    label: "Text",
    note: "Small edits, no account.",
    slugs: ["case-converter", "text-cleaner", "password-generator", "invoice-generator"],
  },
];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
      <header className="max-w-2xl py-16 sm:py-24">
        <h1 className="text-[clamp(2.75rem,6vw,4.5rem)] font-normal leading-[0.98] tracking-[-0.03em]">
          Browser tools
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Small utilities for files, images, YouTube pages, and text. Everything
          runs on this device. No uploads, no account.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          <Link href="/engineering" className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
            How they are built
          </Link>
          {" · "}
          <Link href="/browser-ai" className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
            Models that run in the tab
          </Link>
        </p>
      </header>

      <Link
        href="/browser-ai"
        className="group grid gap-5 rounded-[20px] bg-[var(--accent)] p-6 transition-colors hover:bg-[var(--muted)] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-8"
      >
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
            Browser AI
          </p>
          <h2 className="mt-2 text-2xl font-normal tracking-tight sm:text-3xl">
            Summarise a document, or talk to a personality model
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            T5-small downloads once and summarises PDFs or pasted text. A
            fine-tuned ONNX model you bring can chat on the same device.
          </p>
        </div>
        <span className="text-sm font-medium text-primary" aria-hidden="true">
          Open Browser AI <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </span>
      </Link>

      <div className="mt-16 grid gap-14 pb-20 sm:mt-20">
        {groups.map((group) => (
          <section key={group.label} aria-labelledby={`group-${group.label}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
              <h2 id={`group-${group.label}`} className="text-xl font-normal tracking-tight">
                {group.label}
              </h2>
              <p className="text-sm text-muted-foreground">{group.note}</p>
            </div>
            <ul className="divide-y divide-border">
              {group.slugs.map((slug) => {
                const tool = tools.find((item) => item.slug === slug);
                if (!tool) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={tool.href}
                      className="group flex items-baseline justify-between gap-6 py-4"
                    >
                      <span>
                        <span className="text-[15px] font-medium">{tool.name}</span>
                        <span className="mt-0.5 block text-sm text-muted-foreground">
                          {tool.description}
                        </span>
                      </span>
                      <span
                        className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
