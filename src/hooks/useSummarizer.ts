"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { extractText } from "@/lib/browser-ai/pdf";
import { getPipeline, summarize } from "@/lib/browser-ai/t5";
import type { ChunkProgress, ModelProgress, SummaryResult } from "@/lib/browser-ai/types";

type Stage = "idle" | "extracting" | "loading" | "summarizing" | "done" | "error";

export function useSummarizer() {
  const [stage, setStage] = useState<Stage>("idle");
  const [error, setError] = useState<string | null>(null);
  const [modelProgress, setModelProgress] = useState<ModelProgress | null>(null);
  const [chunkProgress, setChunkProgress] = useState<ChunkProgress | null>(null);
  const [result, setResult] = useState<SummaryResult | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const busyRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  const run = useCallback(
    async (input: { text: string; filename: string; pageCount: number }) => {
      if (busyRef.current) return;
      busyRef.current = true;

      setResult(null);
      setError(null);
      setChunkProgress(null);
      setModelProgress(null);
      setStage("extracting");

      try {
        const cleaned = input.text.replace(/\s+/g, " ").trim();
        if (cleaned.length < 50) {
          throw new Error("Add at least 50 characters.");
        }

        const wordCount = cleaned.split(/\s+/).length;

        setStage("loading");
        await getPipeline((progress) => {
          if (mountedRef.current) setModelProgress({ ...progress });
        });

        setStage("summarizing");
        setModelProgress(null);
        abortRef.current = new AbortController();

        const startedAt = performance.now();
        const summary = await summarize(
          cleaned,
          (chunk) => {
            if (mountedRef.current) setChunkProgress({ ...chunk });
          },
          abortRef.current.signal,
        );
        const genTimeMs = Math.round(performance.now() - startedAt);

        if (!summary.trim()) throw new Error("The model returned no summary.");

        const summaryWords = summary.split(/\s+/).length;
        if (!mountedRef.current) return;

        setResult({
          filename: input.filename,
          original: cleaned,
          summary,
          pageCount: input.pageCount,
          originalWordCount: wordCount,
          summaryWordCount: summaryWords,
          chunksProcessed: Math.ceil(wordCount / 380),
          genTimeMs,
          compressionRatio: Math.round((summaryWords / wordCount) * 1000) / 10,
        });
        setStage("done");
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          if (mountedRef.current) setStage("idle");
          return;
        }
        if (!mountedRef.current) return;
        setError(err instanceof Error ? err.message : "Something went wrong.");
        setStage("error");
      } finally {
        busyRef.current = false;
      }
    },
    [],
  );

  const processFile = useCallback(
    async (file: File) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setStage("extracting");
      setError(null);
      setResult(null);

      try {
        const extraction = await extractText(file);
        busyRef.current = false;
        await run({
          text: extraction.text,
          filename: extraction.filename,
          pageCount: extraction.pageCount,
        });
      } catch (err) {
        busyRef.current = false;
        if (!mountedRef.current) return;
        setError(err instanceof Error ? err.message : "Could not read this PDF.");
        setStage("error");
      }
    },
    [run],
  );

  const processText = useCallback(
    (text: string) => run({ text, filename: "pasted text", pageCount: 1 }),
    [run],
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    busyRef.current = false;
    setStage("idle");
    setError(null);
    setModelProgress(null);
    setChunkProgress(null);
    setResult(null);
  }, []);

  return { stage, error, modelProgress, chunkProgress, result, processFile, processText, reset };
}
