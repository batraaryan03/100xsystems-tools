import type { Metadata } from "next";
import Link from "next/link";
import { BrowserAiWorkbench } from "@/presentation/components/browser-ai/BrowserAiWorkbench";

export const metadata: Metadata = {
  title: "Browser AI",
  description:
    "A T5 summariser and an ONNX personality chat that download once and run on your device.",
};

export default function BrowserAiPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <nav className="mb-8 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="transition-colors hover:text-foreground">
          All tools
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-foreground">Browser AI</span>
      </nav>

      <header className="max-w-2xl">
        <h1 className="text-3xl font-normal tracking-tight sm:text-4xl">Browser AI</h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Two models that run in the tab. The summariser downloads T5-small once.
          The chat loads a fine-tuned ONNX model you provide. Neither sends your
          text to a server.
        </p>
      </header>

      <div className="mt-10">
        <BrowserAiWorkbench />
      </div>

      <p className="mt-14 max-w-2xl border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
        The models are large. T5-small is about 308 MB and the chat model depends
        on the file you bring. Both stay in the browser cache after the first
        load. See <Link href="/engineering" className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">Engineering</Link> for how inference is wired.
      </p>
    </div>
  );
}
