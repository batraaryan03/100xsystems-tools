"use client";

import { useState, useMemo } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "text-cleaner")!;

export default function TextCleanerPage() {
  const [text, setText] = useState("");
  const [options, setOptions] = useState({
    removeExtraWhitespace: true,
    removeLineBreaks: false,
    removeSpecialChars: false,
    trimLines: true,
    removeEmptyLines: false,
    lowercase: false,
  });

  const cleaned = useMemo(() => {
    if (!text) return "";
    let result = text;

    if (options.trimLines) {
      result = result.split("\n").map((l) => l.trim()).join("\n");
    }
    if (options.removeExtraWhitespace) {
      result = result.replace(/[ \t]+/g, " ");
    }
    if (options.removeLineBreaks) {
      result = result.replace(/\n+/g, " ");
    }
    if (options.removeEmptyLines) {
      result = result.replace(/\n\s*\n/g, "\n");
    }
    if (options.removeSpecialChars) {
      result = result.replace(/[^\w\s.,!?;:'"()-]/g, "");
    }
    if (options.lowercase) {
      result = result.toLowerCase();
    }

    return result;
  }, [text, options]);

  const copyResult = () => {
    navigator.clipboard.writeText(cleaned);
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div className="glass rounded-xl p-6">
          <label className="text-sm font-medium block mb-2">Paste your messy text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste text with bad formatting, extra spaces, weird characters..."
            className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-foreground/30 transition-colors h-40 resize-none font-sans"
          />
        </div>

        <div className="glass rounded-xl p-4">
          <p className="text-sm font-medium mb-3">Cleaning options</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {([
              ["removeExtraWhitespace", "Remove extra whitespace"],
              ["trimLines", "Trim each line"],
              ["removeLineBreaks", "Remove line breaks"],
              ["removeEmptyLines", "Remove empty lines"],
              ["removeSpecialChars", "Remove special characters"],
              ["lowercase", "Convert to lowercase"],
            ] as const).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={options[key]}
                  onChange={(e) => setOptions({ ...options, [key]: e.target.checked })}
                  className="w-3.5 h-3.5 accent-foreground"
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        {text && (
          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium">Cleaned text</p>
              <button
                onClick={copyResult}
                className="bg-foreground text-background rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-foreground/90 transition-all"
              >
                Copy
              </button>
            </div>
            <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-sans">{cleaned}</pre>
            <p className="text-xs text-muted-foreground mt-2">
              {text.length} → {cleaned.length} characters
            </p>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
