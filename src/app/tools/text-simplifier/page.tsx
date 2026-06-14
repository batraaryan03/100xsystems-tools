"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { MarkdownRenderer } from "@/presentation/components/composite/MarkdownRenderer";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "text-simplifier")!;

export default function TextSimplifierPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSimplify = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Simplify this text so a 10-year-old can understand it. Keep the meaning but use simple, clear language:\n\n${input}`,
          systemPrompt: "You are a text simplifier. Rewrite complex text in plain, simple English. Be concise. Do not add explanations or meta-commentary — just return the simplified text.",
        }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to simplify text.");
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
          <label className="text-sm font-medium block mb-2">Paste complex text</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste technical text, legal jargon, corporate speak, or any complex text..."
            className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-foreground/30 transition-colors h-40 resize-none font-sans"
          />
          <button
            onClick={handleSimplify}
            disabled={!input.trim() || loading}
            className="mt-3 w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all disabled:opacity-50"
          >
            {loading ? "Simplifying..." : "Simplify Text"}
          </button>
        </div>

        {error && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {result && (
          <div className="glass rounded-xl p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium">Simplified version</p>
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
