"use client";

import { useState, useCallback } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "password-generator")!;

const WORDS = ["correct","horse","battery","staple","cloud","river","mountain","forest","golden","silver","thunder","whisper","gentle","fierce","crystal","shadow","flame","frost","ember","storm","breeze","ocean","meadow","canyon","prism","velvet","copper","jade","coral","ivory","maple","cedar","willow","summit","cove","reef","glacier","dune","marsh","peak","ridge","vale","grove","brook","stone","flint","obsidian","amber","ruby","onyx"];

export default function PasswordGeneratorPage() {
  const [length, setLength] = useState(16);
  const [useSymbols, setUseSymbols] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [memorable, setMemorable] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    if (memorable) {
      const words = Array.from({ length: Math.ceil(length / 8) }, () =>
        WORDS[Math.floor(Math.random() * WORDS.length)]
      );
      setPassword(words.join("-"));
      return;
    }

    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useNumbers) chars += "0123456789";
    if (useSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    setPassword(Array.from(array, (v) => chars[v % chars.length]).join(""));
  }, [length, useSymbols, useNumbers, memorable]);

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div className="glass rounded-xl p-6 space-y-4">
          <div>
            <label className="text-sm font-medium block mb-2">Password length: {length}</label>
            <input
              type="range"
              min="8"
              max="64"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full h-1.5 bg-border/50 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:rounded-full"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={useSymbols}
                onChange={(e) => setUseSymbols(e.target.checked)}
                disabled={memorable}
                className="w-3.5 h-3.5 accent-foreground"
              />
              Symbols
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={useNumbers}
                onChange={(e) => setUseNumbers(e.target.checked)}
                disabled={memorable}
                className="w-3.5 h-3.5 accent-foreground"
              />
              Numbers
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={memorable}
                onChange={(e) => setMemorable(e.target.checked)}
                className="w-3.5 h-3.5 accent-foreground"
              />
              Memorable (words)
            </label>
          </div>

          <button
            onClick={generate}
            className="w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all"
          >
            Generate Password
          </button>
        </div>

        {password && (
          <div className="glass rounded-xl p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium">Generated password</p>
              <button
                onClick={copyPassword}
                className="bg-foreground text-background rounded-lg px-4 py-2 text-xs font-medium hover:bg-foreground/90 transition-all"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <p className="text-lg font-mono break-all leading-relaxed">{password}</p>
            <p className="text-xs text-muted-foreground mt-2">{password.length} characters</p>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
