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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight max-w-xl">
            Free browser tools for everyday files.
          </h1>
          <p className="text-sm text-muted-foreground mt-3 max-w-lg leading-relaxed">
            Merge PDFs, resize images, remove backgrounds, and more.
            Everything runs in your browser — no uploads, no signups, no tracking.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-sm font-medium mb-6">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-xs text-muted-foreground mb-1">01</p>
              <p className="text-sm font-medium">Pick a tool</p>
              <p className="text-xs text-muted-foreground mt-1">
                Choose from PDF, image, or AI tools. Each one solves a specific file task.
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">02</p>
              <p className="text-sm font-medium">Drop your file</p>
              <p className="text-xs text-muted-foreground mt-1">
                Upload directly from your device. Files never leave your browser.
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">03</p>
              <p className="text-sm font-medium">Download the result</p>
              <p className="text-xs text-muted-foreground mt-1">
                Get your processed file instantly. No waiting, no servers, no cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Different */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-sm font-medium mb-6">Why this is different</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
            <div>
              <p className="text-sm font-medium mb-1">Private by default</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Other tools upload your files to their servers. Ours never leaves your device.
                Processing happens entirely in your browser using WebAssembly and client-side JavaScript.
                We literally cannot see your files.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium mb-1">No accounts, no limits</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No signups, no watermarks, no daily limits. Every tool is free
                and works immediately. There is nothing to install.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium mb-1">Works offline</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Once a tool loads, it can work without an internet connection.
                Your files are processed locally — no network required after the initial page load.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium mb-1">AI runs on your machine</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Features like background removal use ONNX models that run directly in your browser.
                The AI computation happens on your device, not on a server.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-sm mb-6">
            <Input
              placeholder="Search tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white border-border h-9 text-sm"
            />
          </div>

          <div className="flex gap-1 mb-8 text-xs">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-3 py-1 transition-colors ${
                  activeCategory === cat.slug
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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

      {/* FAQ */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-sm font-medium mb-6">Common questions</h2>
          <div className="space-y-6 max-w-3xl">
            <div>
              <p className="text-sm font-medium">Are my files uploaded anywhere?</p>
              <p className="text-xs text-muted-foreground mt-1">
                No. All processing happens in your browser. Your files never leave your device.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium">Is it really free?</p>
              <p className="text-xs text-muted-foreground mt-1">
                Yes. No signups, no watermarks, no hidden fees. Every tool is completely free.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium">What browsers are supported?</p>
              <p className="text-xs text-muted-foreground mt-1">
                Chrome, Firefox, Safari, and Edge. Any modern browser from the last 3 years works.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium">How does the AI background removal work?</p>
              <p className="text-xs text-muted-foreground mt-1">
                It uses a neural network (MODNet) that runs entirely in your browser via WebAssembly.
                The model is downloaded once and cached — subsequent uses are instant.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium">Can I use this on mobile?</p>
              <p className="text-xs text-muted-foreground mt-1">
                Yes. All tools work on mobile browsers. Some AI tools may be slower on older devices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
