"use client";

import { useCallback, useRef, useState } from "react";
import { unzip } from "fflate";
import { useSummarizer } from "@/hooks/useSummarizer";
import { OnnxChat, type ModelConfig } from "@/lib/browser-ai/onnx-chat";
import type { TokenizerConfig } from "@/lib/browser-ai/bpe-tokenizer";

type Tab = "summarise" | "chat";
type Message = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT =
  "You are an AI trained to adopt the writing style, tone, and personality of the text provided during training. Respond naturally as if you are that persona.";

function formatMb(bytes: number) {
  return `${Math.round(bytes / 1024 / 1024)} MB`;
}

export function BrowserAiWorkbench() {
  const [tab, setTab] = useState<Tab>("summarise");

  return (
    <div>
      <div className="flex gap-2 border-b border-border" role="tablist" aria-label="Browser AI modes">
        {(
          [
            ["summarise", "Summarise"],
            ["chat", "Personality chat"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            onClick={() => setTab(id)}
            className={`-mb-px border-b-2 px-1 py-3 text-sm transition-colors ${
              tab === id
                ? "border-primary font-medium text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="pt-8">
        {tab === "summarise" ? <SummarisePanel /> : <ChatPanel />}
      </div>
    </div>
  );
}

function SummarisePanel() {
  const { stage, error, modelProgress, chunkProgress, result, processFile, processText, reset } =
    useSummarizer();
  const [text, setText] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  const busy = stage === "extracting" || stage === "loading" || stage === "summarizing";

  return (
    <section id="panel-summarise" role="tabpanel" aria-label="Summarise">
      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
        T5-small downloads once, then summarises on this device. The download is
        about 308 MB and stays in the browser cache. PDF text extraction happens
        before the model runs.
      </p>

      {!result && (
        <div className="mt-6 grid gap-4">
          <label className="grid gap-2 text-sm font-medium">
            Paste text
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              disabled={busy}
              rows={7}
              placeholder="Paste an article, notes, or a report."
              className="w-full resize-y rounded-[10px] border border-border bg-card px-4 py-3 text-sm font-normal leading-relaxed outline-none transition-colors focus:border-input disabled:opacity-60"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => processText(text)}
              disabled={busy || text.trim().length < 50}
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              {busy ? "Working…" : "Summarise text"}
            </button>
            <span className="text-sm text-muted-foreground">or</span>
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              disabled={busy}
              className="rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:bg-muted disabled:opacity-40"
            >
              Choose a PDF
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) processFile(file);
              }}
            />
          </div>
        </div>
      )}

      {modelProgress && (
        <div className="mt-6 rounded-[10px] border border-border bg-card p-4 text-sm">
          <p className="font-medium">
            {modelProgress.status === "compiling" ? "Compiling the model" : "Downloading the model"}
          </p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-primary transition-[width]"
              style={{ width: `${Math.min(100, modelProgress.loaded)}%` }}
            />
          </div>
          <p className="mt-2 text-muted-foreground">
            {Math.round(modelProgress.loaded)}%
            {modelProgress.currentFile ? ` · ${modelProgress.currentFile}` : ""}
          </p>
        </div>
      )}

      {stage === "summarizing" && (
        <p className="mt-6 text-sm text-muted-foreground">
          Writing the summary
          {chunkProgress ? ` · part ${chunkProgress.index + 1} of ${chunkProgress.total}` : "…"}
        </p>
      )}

      {error && (
        <div className="mt-6 rounded-[10px] border border-border bg-card p-4 text-sm">
          <p className="font-medium">That did not work.</p>
          <p className="mt-1 text-muted-foreground">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {result.originalWordCount} words to {result.summaryWordCount} ·{" "}
              {result.pageCount} {result.pageCount === 1 ? "page" : "pages"} ·{" "}
              {(result.genTimeMs / 1000).toFixed(1)}s
            </p>
            <div className="flex gap-4 text-sm">
              <button
                type="button"
                onClick={() => navigator.clipboard.writeText(result.summary)}
                className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
              >
                Copy
              </button>
              <button
                type="button"
                onClick={reset}
                className="text-muted-foreground underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-current"
              >
                Start over
              </button>
            </div>
          </div>
          <div className="mt-4 whitespace-pre-wrap rounded-[10px] border border-border bg-card p-5 text-[15px] leading-relaxed">
            {result.summary}
          </div>
        </div>
      )}
    </section>
  );
}

function ChatPanel() {
  const [modelName, setModelName] = useState("");
  const [chat, setChat] = useState<OnnxChat | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadStatus, setLoadStatus] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [streaming, setStreaming] = useState("");
  const [error, setError] = useState("");
  const [systemPrompt, setSystemPrompt] = useState(SYSTEM_PROMPT);
  const abortRef = useRef<AbortController | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const loadModel = useCallback(async (file: File) => {
    setLoading(true);
    setError("");
    setLoadStatus("Reading the ZIP…");

    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const files = await new Promise<Record<string, Uint8Array>>((resolve, reject) => {
        unzip(bytes, (err, contents) => {
          if (err) reject(new Error("Could not extract this ZIP."));
          else resolve(contents as Record<string, Uint8Array>);
        });
      });

      const byName = new Map<string, Uint8Array>();
      for (const [name, data] of Object.entries(files)) {
        byName.set(name.split("/").pop() ?? name, data);
      }

      const onnx = byName.get("model.onnx");
      const configBytes = byName.get("config.json");
      const tokenizerBytes = byName.get("tokenizer.json");
      if (!onnx || !configBytes || !tokenizerBytes) {
        throw new Error("The ZIP needs model.onnx, config.json, and tokenizer.json.");
      }

      const config: ModelConfig = JSON.parse(new TextDecoder().decode(configBytes));
      const tokenizer: TokenizerConfig = JSON.parse(new TextDecoder().decode(tokenizerBytes));

      setLoadStatus("Loading the model into the browser…");
      const instance = await OnnxChat.create(
        onnx.buffer.slice(onnx.byteOffset, onnx.byteOffset + onnx.byteLength) as ArrayBuffer,
        config,
        tokenizer,
      );

      setChat(instance);
      setModelName(config.model_type ?? "Personality model");
      setMessages([
        {
          role: "assistant",
          content: "Model loaded. Write a message and it will answer in the trained voice.",
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load this model.");
      setChat(null);
    } finally {
      setLoading(false);
      setLoadStatus("");
    }
  }, []);

  const send = useCallback(async () => {
    if (!chat || !input.trim() || generating) return;
    const message = input.trim();
    setInput("");
    setError("");
    setGenerating(true);
    setStreaming("");

    const history = messages
      .filter((entry) => entry.role === "user" || entry.role === "assistant")
      .slice(-8);

    setMessages((current) => [...current, { role: "user", content: message }]);

    try {
      abortRef.current = new AbortController();
      const answer = await chat.generate(message, {
        maxTokens: 220,
        temperature: 0.8,
        topP: 0.9,
        systemPrompt,
        messages: history,
        onToken: (partial) => setStreaming(partial),
        signal: abortRef.current.signal,
      });

      setMessages((current) => [
        ...current,
        { role: "assistant", content: answer || "The model returned an empty answer." },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed.");
    } finally {
      setStreaming("");
      setGenerating(false);
    }
  }, [chat, generating, input, messages, systemPrompt]);

  return (
    <section id="panel-chat" role="tabpanel" aria-label="Personality chat">
      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Bring a fine-tuned GPT-style model exported as ONNX. The ZIP must contain{" "}
        <code className="font-mono text-xs">model.onnx</code>,{" "}
        <code className="font-mono text-xs">config.json</code>, and{" "}
        <code className="font-mono text-xs">tokenizer.json</code>. Inference runs
        with ONNX Runtime Web; the file never leaves the page.
      </p>

      {!chat && (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={loading}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            {loading ? "Loading…" : "Choose a model ZIP"}
          </button>
          <input
            ref={fileInput}
            type="file"
            accept=".zip,application/zip"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) loadModel(file);
            }}
          />
          {loadStatus && <span className="text-sm text-muted-foreground">{loadStatus}</span>}
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-[10px] border border-border bg-card p-4 text-sm">
          <p className="font-medium">That did not work.</p>
          <p className="mt-1 text-muted-foreground">{error}</p>
        </div>
      )}

      {chat && (
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 text-sm">
            <span className="font-medium">{modelName}</span>
            <button
              type="button"
              onClick={() => {
                abortRef.current?.abort();
                setChat(null);
                setMessages([]);
              }}
              className="text-muted-foreground underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-current"
            >
              Use another model
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={
                  message.role === "user"
                    ? "ml-auto max-w-[85%] rounded-[14px] bg-[var(--accent)] px-4 py-3 text-sm leading-relaxed"
                    : "mr-auto max-w-[90%] whitespace-pre-wrap text-sm leading-relaxed"
                }
              >
                {message.content}
              </div>
            ))}
            {streaming && (
              <div className="mr-auto max-w-[90%] whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                {streaming}
              </div>
            )}
            {generating && !streaming && (
              <p className="text-sm text-muted-foreground">Thinking on this device…</p>
            )}
          </div>

          <label className="mt-6 grid gap-2 text-sm font-medium">
            System prompt
            <input
              value={systemPrompt}
              onChange={(event) => setSystemPrompt(event.target.value)}
              className="w-full rounded-[10px] border border-border bg-card px-4 py-2.5 text-sm font-normal outline-none transition-colors focus:border-input"
            />
          </label>

          <div className="mt-4 flex gap-2">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  send();
                }
              }}
              placeholder="Write a message"
              className="min-w-0 flex-1 rounded-[10px] border border-border bg-card px-4 py-2.5 text-sm outline-none transition-colors focus:border-input"
            />
            <button
              type="button"
              onClick={send}
              disabled={generating || !input.trim()}
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
