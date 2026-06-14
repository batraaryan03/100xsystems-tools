import Link from "next/link";
import type { ToolSeo } from "@/shared/types";

interface SeoContentProps {
  content: ToolSeo;
  toolName: string;
}

export function SeoContent({ content, toolName }: SeoContentProps) {
  return (
    <div className="mt-12 border-t border-border pt-10 space-y-12">
      {/* Long Description */}
      <section>
        <h2 className="text-xl font-semibold mb-4">
          {toolName === "Compress PDF"
            ? "Best Free PDF Compressor Online"
            : toolName === "Merge PDF"
            ? "Free Online PDF Merger"
            : toolName === "Split PDF"
            ? "Free Online PDF Splitter"
            : toolName === "Compress Image"
            ? "Best Free Image Compressor Online"
            : toolName === "Resize Image"
            ? "Free Online Image Resizer"
            : toolName === "Remove Background"
            ? "Free AI Background Remover"
            : "Free Online Color Picker from Image"}
        </h2>
        {content.longDescription.split("\n\n").map((paragraph, i) => (
          <p key={i} className="text-sm text-muted-foreground leading-relaxed mb-4">
            {paragraph}
          </p>
        ))}
      </section>

      {/* How It Works - Detailed */}
      <section>
        <h2 className="text-xl font-semibold mb-4">
          How to {toolName.replace("Compress ", "Compress ").replace("Merge ", "Merge ").replace("Split ", "Split ")}
        </h2>
        <div className="space-y-4">
          {content.howItWorks.map((item, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-2xl font-light text-border shrink-0 w-8">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-sm font-medium">{item.step}</p>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Section */}
      <section>
        <h2 className="text-xl font-semibold mb-4">
          Why Use {toolName} on 100X Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium mb-1">Private by default</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All processing happens in your browser. Your files never leave your device.
              We cannot see or access your documents. This makes it the safest way to handle
              sensitive or confidential files.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium mb-1">No accounts, no limits</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              No signups, no watermarks, no daily limits. Every tool is free
              and works immediately. There is nothing to install or configure.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium mb-1">Works offline</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Once the tool loads, it can work without an internet connection.
              Your files are processed locally — no network required after the initial page load.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium mb-1">Fast and accurate</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Results in seconds. No waiting for server processing, no queue,
              no upload/download delays. The tool runs at the speed of your device.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-xl font-semibold mb-4">
          Frequently Asked Questions
        </h2>
        <div className="space-y-0 divide-y divide-border">
          {content.faq.map((item, i) => (
            <details key={i} className="group py-4">
              <summary className="text-sm font-medium cursor-pointer list-none flex items-center justify-between">
                {item.q}
                <span className="text-muted-foreground group-open:rotate-45 transition-transform text-lg shrink-0 ml-4">+</span>
              </summary>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed pr-8">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Related Content */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Related Tools</h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {content.relatedContent}
        </p>
      </section>

      {/* Privacy Notice */}
      <section className="border border-border p-6">
        <p className="text-sm font-medium mb-2">Private by Design</p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Unlike many free online tools, we do not upload your files to any server.
          We do not store or track your documents. We do not require registration or accounts.
          Everything runs locally in your browser. You can safely use this tool with
          sensitive documents — contracts, invoices, reports, or personal files.
        </p>
      </section>
    </div>
  );
}
