"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { MarkdownRenderer } from "@/presentation/components/composite/MarkdownRenderer";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "tone-shifter")!;

type Tone = "professional" | "polite" | "firm";

const tones: { id: Tone; label: string; description: string }[] = [
  { id: "professional", label: "Professional", description: "Formal, clear, business-appropriate" },
  { id: "polite", label: "Polite", description: "Warm, courteous, considerate" },
  { id: "firm", label: "Firm", description: "Direct, assertive, no ambiguity" },
];

export default function ToneShifterPage() {
  const [input, setInput] = useState("");
  const [tone, setTone] = useState<Tone>("professional");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleShift = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    const toneDescriptions: Record<Tone, string> = {
      professional: "Rewrite in a professional, formal business tone. Clear, concise, no slang.",
      polite: "Rewrite in a polite, warm, courteous tone. Friendly but still appropriate for work.",
      firm: "Rewrite in a firm, direct, assertive tone. Clear boundaries, no ambiguity.",
    };

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `${toneDescriptions[tone]}\n\nOriginal text:\n${input}`,
          systemPrompt: "You are a tone shifter. Rewrite text in the specified tone. Keep the core message. Return only the rewritten text.",
        }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to shift tone.");
    } finally {
      setLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div className="glass rounded-xl p-6">
          <label className="text-sm font-medium block mb-2">Paste your message</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste a message you want to rewrite..."
            className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-foreground/30 transition-colors h-32 resize-none font-sans"
          />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">Choose tone</p>
          <div className="grid grid-cols-3 gap-2">
            {tones.map((t) => (
              <button
                key={t.id}
                onClick={() => setTone(t.id)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  tone === t.id
                    ? "border-foreground bg-foreground/5"
                    : "border-border hover:border-foreground/30"
                }`}
              >
                <p className="text-sm font-medium">{t.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{t.description}</p>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleShift}
          disabled={!input.trim() || loading}
          className="w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all disabled:opacity-50"
        >
          {loading ? "Rewriting..." : "Rewrite Message"}
        </button>

        {error && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {result && (
          <div className="glass rounded-xl p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium">Rewritten message</p>
              <button
                onClick={copyResult}
                className="bg-foreground text-background rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-foreground/90 transition-all"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <MarkdownRenderer content={result} />
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
