import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Engineering",
  description:
    "How the browser tools are built: local file processing, model loading, PDF text extraction, and the limits of each approach.",
};

const notes = [
  {
    title: "Files stay on the device",
    body: [
      "PDF work uses pdf-lib and a compression pass; image work uses the Canvas API. Input bytes are read with File.arrayBuffer and never leave the tab. There is no upload endpoint and no storage bucket.",
      "That choice limits the size of a file to what the browser can hold in memory, not to what a server will accept. It also means a reload discards the work, so each tool offers its result as a download.",
    ],
  },
  {
    title: "YouTube reads public pages",
    body: [
      "Thumbnail, tag, description, playlist, and channel tools fetch public YouTube pages and oEmbed data. They return what the page already exposes. No account, cookie, or API key is involved.",
      "Because the input is an HTML page, a markup change can break a tool without warning. Each tool reports a failed parse instead of returning an empty result.",
    ],
  },
  {
    title: "Summaries run through T5-small",
    body: [
      "PDF text is extracted with pdfjs-dist, cleaned, and split into overlapping chunks below the model's token limit. T5-small runs through @huggingface/transformers on ONNX Runtime Web with the WASM backend.",
      "The first run downloads the model and keeps it in the browser cache. Later runs start from the cached weights. Long documents take time proportional to the number of chunks, and the result is a summary of each chunk, not a single global pass.",
    ],
  },
  {
    title: "Personality chat loads your model",
    body: [
      "A ZIP containing model.onnx, config.json, and tokenizer.json is unpacked in the page. The tokenizer is a byte-pair encoder written against the exported vocabulary; generation samples from the logits with temperature and top-p, then decodes the new tokens.",
      "There is no hosted personality model. You bring a fine-tuned export and it runs at whatever speed the device can manage. A phone will be slow; a laptop is usable.",
    ],
  },
];

export default function EngineeringPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <nav className="mb-8 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="transition-colors hover:text-foreground">
          All tools
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-foreground">Engineering</span>
      </nav>

      <header className="max-w-2xl">
        <h1 className="text-3xl font-normal tracking-tight sm:text-4xl">Engineering</h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          The tools are small, but each one makes a trade. These notes record the
          trade, so the interface does not have to pretend.
        </p>
      </header>

      <div className="mt-14 grid max-w-3xl gap-12">
        {notes.map((note) => (
          <section key={note.title} aria-labelledby={note.title}>
            <h2 className="border-b border-border pb-3 text-xl font-normal tracking-tight" id={note.title}>
              {note.title}
            </h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
              {note.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-16 max-w-2xl border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
        Source is on{" "}
        <a
          href="https://github.com/aryanbatras/100xsystems-tools"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
        .
      </p>
    </div>
  );
}
