import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — 100X Tools",
  description: "Learn about 100X Tools — free browser-based tools for everyday files. Private by design, no uploads, no tracking.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-semibold tracking-tight mb-6">About 100X Tools</h1>

      <div className="space-y-6 text-base text-muted-foreground leading-relaxed">
        <p>
          100X Tools is a collection of free browser-based tools for everyday file tasks.
          Merge PDFs, compress images, remove backgrounds, and more — all running entirely
          in your browser.
        </p>

        <p>
          Most online tools ask you to upload your files to their servers. We believe that
          is unnecessary. Modern browsers are powerful enough to process files locally,
          which means your data never has to leave your device.
        </p>

        <h2 className="text-xl font-semibold text-foreground pt-4">Privacy by design</h2>
        <p>
          Every tool on this site processes files directly in your browser using
          WebAssembly and client-side JavaScript. We have no server-side processing.
          Your files are never uploaded, stored, or tracked. We literally cannot see
          your data.
        </p>

        <h2 className="text-xl font-semibold text-foreground pt-4">How it works</h2>
        <p>
          The tools use modern web technologies like WebAssembly, ONNX Runtime, and
          the Canvas API to process files locally. For AI features like background
          removal, neural networks run directly in your browser using WebAssembly.
          The models are downloaded once and cached for instant subsequent use.
        </p>

        <h2 className="text-xl font-semibold text-foreground pt-4">Built by 100X Systems</h2>
        <p>
          This project is built by 100X Systems. We focus on creating tools that
          are fast, private, and accessible to everyone. No accounts, no subscriptions,
          no hidden fees.
        </p>

        <div className="border border-border rounded-xl p-6 mt-8">
          <p className="text-sm font-medium text-foreground mb-2">Our promise</p>
          <ul className="text-sm space-y-2">
            <li>• Free forever, no hidden costs</li>
            <li>• No accounts or signups required</li>
            <li>• No file uploads — everything runs in your browser</li>
            <li>• No tracking, analytics, or data collection</li>
            <li>• Open about how everything works</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
