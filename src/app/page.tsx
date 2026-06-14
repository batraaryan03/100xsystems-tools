"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { ToolCard } from "@/presentation/components/composite/ToolCard";
import { tools, categories } from "@/application/constants/tools";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesCategory =
        activeCategory === "all" || tool.category === activeCategory;
      const matchesSearch =
        !search ||
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight max-w-2xl leading-tight">
            Free browser tools for everyday files.
          </h1>
          <p className="text-lg text-muted-foreground mt-4 max-w-xl leading-relaxed">
            Merge PDFs, resize images, remove backgrounds, and more.
            Everything runs in your browser — no uploads, no signups, no tracking.
          </p>
          <div className="flex flex-wrap gap-4 mt-8 text-sm text-muted-foreground">
            <span>100% browser-based</span>
            <span className="text-border">|</span>
            <span>No data collection</span>
            <span className="text-border">|</span>
            <span>Always free</span>
            <span className="text-border">|</span>
            <span>Fast and secure</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-lg font-semibold mb-8">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <p className="text-3xl font-light text-border mb-3">01</p>
              <p className="text-base font-medium">Pick a tool</p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Choose from PDF, image, or AI tools. Each one solves a specific file task.
              </p>
            </div>
            <div>
              <p className="text-3xl font-light text-border mb-3">02</p>
              <p className="text-base font-medium">Drop your file</p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Upload directly from your device. Files never leave your browser.
              </p>
            </div>
            <div>
              <p className="text-3xl font-light text-border mb-3">03</p>
              <p className="text-base font-medium">Download the result</p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Get your processed file instantly. No waiting, no servers, no cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Different */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-lg font-semibold mb-8">Why this is different</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl">
            <div>
              <p className="text-base font-medium mb-2">Private by default</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Other tools upload your files to their servers. Ours never leaves your device.
                Processing happens entirely in your browser using WebAssembly and client-side JavaScript.
                We literally cannot see your files.
              </p>
            </div>
            <div>
              <p className="text-base font-medium mb-2">No accounts, no limits</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                No signups, no watermarks, no daily limits. Every tool is free
                and works immediately. There is nothing to install.
              </p>
            </div>
            <div>
              <p className="text-base font-medium mb-2">Works offline</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Once a tool loads, it can work without an internet connection.
                Your files are processed locally — no network required after the initial page load.
              </p>
            </div>
            <div>
              <p className="text-base font-medium mb-2">AI runs on your machine</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Features like background removal use ONNX models that run directly in your browser.
                The AI computation happens on your device, not on a server.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-lg font-semibold mb-6">All tools</h2>

          <div className="max-w-sm mb-6">
            <Input
              placeholder="Search tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white border-border h-10 text-sm"
            />
          </div>

          <div className="flex gap-1 mb-8">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-4 py-1.5 text-sm transition-colors ${
                  activeCategory === cat.slug
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>

          {filteredTools.length === 0 && (
            <p className="text-sm text-muted-foreground py-12 text-center">
              No tools found.
            </p>
          )}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-2xl font-semibold">0</p>
              <p className="text-sm text-muted-foreground mt-1">Files uploaded</p>
            </div>
            <div>
              <p className="text-2xl font-semibold">$0</p>
              <p className="text-sm text-muted-foreground mt-1">Forever free</p>
            </div>
            <div>
              <p className="text-2xl font-semibold">100%</p>
              <p className="text-sm text-muted-foreground mt-1">Private</p>
            </div>
            <div>
              <p className="text-2xl font-semibold">7</p>
              <p className="text-sm text-muted-foreground mt-1">Tools available</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-lg font-semibold mb-8">Frequently asked questions</h2>
          <div className="space-y-0 divide-y divide-border max-w-3xl">
            {[
              {
                q: "Are my files uploaded anywhere?",
                a: "No. All processing happens in your browser. Your files never leave your device. We have no server-side processing — everything runs client-side using WebAssembly and JavaScript.",
              },
              {
                q: "Is it really free?",
                a: "Yes. No signups, no watermarks, no hidden fees. Every tool is completely free and works immediately.",
              },
              {
                q: "What browsers are supported?",
                a: "Chrome, Firefox, Safari, and Edge. Any modern browser from the last 3 years works. For AI tools, WebGPU-capable browsers get the best performance.",
              },
              {
                q: "How does the AI background removal work?",
                a: "It uses a neural network (MODNet) that runs entirely in your browser via WebAssembly. The model is downloaded once and cached — subsequent uses are instant. No data is sent to any server.",
              },
              {
                q: "Can I use this on mobile?",
                a: "Yes. All tools work on mobile browsers. Some AI tools may be slower on older devices due to processor limitations.",
              },
              {
                q: "How does PDF compression work?",
                a: "The tool offers three strategies: Lossless (structural optimization, no quality loss), Balanced (smart multi-strategy, recommended), and Maximum (aggressive DPI and quality reduction). It analyzes your PDF and picks the best approach.",
              },
              {
                q: "What image formats are supported?",
                a: "JPEG, PNG, WebP, and BMP for compression and resizing. The color picker supports all image formats. Background removal works with JPEG, PNG, and WebP.",
              },
              {
                q: "Is my data tracked or stored?",
                a: "No. We do not use analytics, cookies, or any tracking. We have no database. Your files are processed in memory and discarded when you close the tab.",
              },
            ].map((item, i) => (
              <details key={i} className="group py-4">
                <summary className="text-sm font-medium cursor-pointer list-none flex items-center justify-between">
                  {item.q}
                  <span className="text-muted-foreground group-open:rotate-45 transition-transform text-lg">+</span>
                </summary>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed pr-8">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
