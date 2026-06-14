"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { MarkdownRenderer } from "@/presentation/components/composite/MarkdownRenderer";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "excel-formula-maker")!;

export default function ExcelFormulaMakerPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Convert this plain English description into an Excel/Google Sheets formula:\n\n"${input}"\n\nReturn ONLY the formula. If the description is unclear, make your best interpretation. Include a brief 1-line explanation after the formula.`,
          systemPrompt: "You are an Excel formula expert. Convert plain English descriptions into working spreadsheet formulas (Excel and Google Sheets compatible). Return the formula first, then a brief explanation. Use standard function names (VLOOKUP, XLOOKUP, SUMIFS, etc.).",
        }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate formula.");
    } finally {
      setLoading(false);
    }
  };

  const copyFormula = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div className="glass rounded-xl p-6">
          <label className="text-sm font-medium block mb-2">Describe what you want in plain English</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='e.g., "I want to search for names in column A and return the email from column B"'
            className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-foreground/30 transition-colors h-32 resize-none font-sans"
          />
          <div className="mt-3 space-y-2">
            <p className="text-xs text-muted-foreground">Examples:</p>
            <div className="flex flex-wrap gap-2">
              {[
                "Sum all values in column B where column A is \"Sales\"",
                "Count cells in column C that are greater than 100",
                "Concatenate first name (A) and last name (B) with a space",
                "If cell A1 is greater than 10, show \"High\", otherwise \"Low\"",
              ].map((example, i) => (
                <button
                  key={i}
                  onClick={() => setInput(example)}
                  className="text-xs text-muted-foreground border border-border rounded-lg px-2 py-1 hover:border-foreground/30 transition-colors text-left"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={handleGenerate}
            disabled={!input.trim() || loading}
            className="mt-4 w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Formula"}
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
              <p className="text-sm font-medium">Generated formula</p>
              <button
                onClick={copyFormula}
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
