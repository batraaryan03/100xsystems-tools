"use client";

import { useState, useMemo } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "case-converter")!;

type CaseType = "upper" | "lower" | "title" | "sentence" | "capitalized";

export default function CaseConverterPage() {
  const [text, setText] = useState("");
  const [activeCase, setActiveCase] = useState<CaseType>("lower");

  const converted = useMemo(() => {
    if (!text) return "";
    switch (activeCase) {
      case "upper": return text.toUpperCase();
      case "lower": return text.toLowerCase();
      case "title": return text.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
      case "sentence": return text.replace(/(^\s*|[.!?]\s+)([a-z])/g, (m, p, c) => p + c.toUpperCase());
      case "capitalized": return text.replace(/\b\w/g, (c) => c.toUpperCase());
      default: return text;
    }
  }, [text, activeCase]);

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, "").length;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim()).length;
    const paragraphs = text.split(/\n\n+/).filter((s) => s.trim()).length;
    return { words, chars, charsNoSpace, sentences, paragraphs };
  }, [text]);

  const copyResult = () => {
    navigator.clipboard.writeText(converted);
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div className="glass rounded-xl p-6">
          <label className="text-sm font-medium block mb-2">Enter or paste your text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here..."
            className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-foreground/30 transition-colors h-40 resize-none font-sans"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["lower", "upper", "title", "sentence", "capitalized"] as CaseType[]).map((c) => (
            <button
              key={c}
              onClick={() => setActiveCase(c)}
              className={`px-4 py-2 text-sm rounded-xl transition-all border ${
                activeCase === c
                  ? "bg-foreground text-background border-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/30"
              }`}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>

        {text && (
          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium">Result</p>
              <button
                onClick={copyResult}
                className="bg-foreground text-background rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-foreground/90 transition-all"
              >
                Copy
              </button>
            </div>
            <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-sans">{converted}</pre>
          </div>
        )}

        {text && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm font-medium mb-2">Stats</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
              <div>
                <p className="text-lg font-semibold">{stats.words}</p>
                <p className="text-xs text-muted-foreground">Words</p>
              </div>
              <div>
                <p className="text-lg font-semibold">{stats.chars}</p>
                <p className="text-xs text-muted-foreground">Characters</p>
              </div>
              <div>
                <p className="text-lg font-semibold">{stats.charsNoSpace}</p>
                <p className="text-xs text-muted-foreground">No spaces</p>
              </div>
              <div>
                <p className="text-lg font-semibold">{stats.sentences}</p>
                <p className="text-xs text-muted-foreground">Sentences</p>
              </div>
              <div>
                <p className="text-lg font-semibold">{stats.paragraphs}</p>
                <p className="text-xs text-muted-foreground">Paragraphs</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
