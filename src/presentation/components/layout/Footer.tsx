import Link from "next/link";
import { tools } from "@/application/constants/tools";

const groups = [
  { label: "PDF", slugs: ["compress-pdf", "merge-pdf", "split-pdf", "image-to-pdf"] },
  { label: "Image", slugs: ["compress-image", "resize-image", "remove-background", "color-picker", "social-media-resizer"] },
  { label: "YouTube", slugs: ["youtube-thumbnail", "youtube-tags", "youtube-description", "youtube-playlist-extractor", "youtube-channel-videos", "youtube-banner"] },
  { label: "Text", slugs: ["case-converter", "text-cleaner", "password-generator", "invoice-generator"] },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="sm:col-span-2">
            <p className="text-sm font-medium">Browser Tools</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Built by Aryan Batra. Files are processed on this device; language
              models are downloaded once and run in the browser.
            </p>
            <a
              href="https://aryanbatras.com"
              className="mt-4 inline-block text-sm underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
            >
              aryanbatras.com <span aria-hidden="true">↗</span>
            </a>
          </div>
          {groups.map((group) => (
            <div key={group.label}>
              <p className="text-sm font-medium">{group.label}</p>
              <ul className="mt-3 space-y-2">
                {group.slugs.map((slug) => {
                  const tool = tools.find((item) => item.slug === slug);
                  if (!tool) return null;
                  return (
                    <li key={slug}>
                      <Link
                        href={tool.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Aryan Batra</span>
          <div className="flex gap-5">
            <Link href="/browser-ai" className="hover:text-foreground">Browser AI</Link>
            <Link href="/engineering" className="hover:text-foreground">Engineering</Link>
            <a href="https://github.com/aryanbatras/100xsystems-tools" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Source <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
