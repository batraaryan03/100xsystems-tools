"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { ToolCard } from "@/presentation/components/composite/ToolCard";
import { tools, categories } from "@/application/constants/tools";
import { Highlighter } from "@/components/ui/highlighter";
import { NumberTicker } from "@/components/ui/number-ticker";
import { DotPattern } from "@/components/ui/dot-pattern";
import { NoiseTexture } from "@/components/ui/noise-texture";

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
      {/* Hero + Tools Grid */}
      <section className="relative border-b border-border overflow-hidden">
        <DotPattern className="opacity-30" width={20} height={20} cr={1} />
        <NoiseTexture className="opacity-20" noiseOpacity={0.3} />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight max-w-2xl leading-tight">
            Free browser tools for{" "}
            <Highlighter action="highlight" color="#ffd1dc" isView>
              everyday files
            </Highlighter>
            .
          </h1>
          <p className="text-lg text-muted-foreground mt-4 max-w-xl leading-relaxed">
            Merge PDFs, resize images, remove backgrounds, and more.
            Everything runs in your browser — no uploads, no signups, no tracking.
          </p>

          <div className="mt-10 max-w-sm">
            <Input
              placeholder="Search tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white border-border h-10 text-sm"
            />
          </div>

          <div className="flex gap-1 mt-4 mb-8">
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

          <div id="tools" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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

      {/* Demo Video */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-lg font-semibold mb-4">See it in action</h2>
          <p className="text-sm text-muted-foreground mb-6 max-w-xl">
            Everything runs in your browser. No uploads, no waiting. Just drop a file and get your result instantly.
          </p>
          <div className="glass rounded-2xl overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              className="w-full aspect-video object-cover"
            >
              <source src="https://videos.pexels.com/video-files/5926382/5926382-hd_1920_1080_25fps.mp4" type="video/mp4" />
            </video>
          </div>
          <p className="text-xs text-muted-foreground/60 mt-3">
            Video by Artem Podrez on Pexels
          </p>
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

      {/* Trust Badges with NumberTicker */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-semibold">
                <NumberTicker value={0} />
              </p>
              <p className="text-sm text-muted-foreground mt-1">Files uploaded</p>
            </div>
            <div>
              <p className="text-3xl font-semibold">$<NumberTicker value={0} /></p>
              <p className="text-sm text-muted-foreground mt-1">Forever free</p>
            </div>
            <div>
              <p className="text-3xl font-semibold"><NumberTicker value={100} />%</p>
              <p className="text-sm text-muted-foreground mt-1">Private</p>
            </div>
            <div>
              <p className="text-3xl font-semibold"><NumberTicker value={7} /></p>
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

      {/* Unsplash Attribution */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-xs text-muted-foreground/60">
            Photos by Mikhail Vasilyev, Carlos Muza, Alejandro Escamilla, Darius Bashar,
            Caio Resende, Aiony Haust, and Kobby Mendez on{" "}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground transition-colors">
              Unsplash
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
