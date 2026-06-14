"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/presentation/components/composite/FileUpload";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { useFileUpload } from "@/application/hooks/useFileUpload";
import { tools } from "@/application/constants/tools";
import { formatBytes, downloadBlob } from "@/lib/utils";
import { compress } from "@quicktoolsone/pdf-compress";

const tool = tools.find((t) => t.slug === "compress-pdf")!;

const presets = [
  {
    id: "lossless" as const,
    name: "Lossless",
    description: "No quality loss. Best for text-heavy documents. Typically saves 5-15%.",
  },
  {
    id: "balanced" as const,
    name: "Balanced",
    description: "Recommended. Smart multi-strategy approach. Saves 30-70% for image-heavy PDFs.",
  },
  {
    id: "max" as const,
    name: "Maximum",
    description: "Aggressive compression. Lower DPI and quality. Saves 60-90% for image-heavy PDFs.",
  },
];

export default function CompressPDFPage() {
  const { file, preview, state, setState, onDrop, onInputChange, reset, inputRef } =
    useFileUpload(tool.fileTypes, tool.maxFileSize);
  const [preset, setPreset] = useState<"lossless" | "balanced" | "max">("balanced");
  const [result, setResult] = useState<{
    blob: Blob;
    originalSize: number;
    compressedSize: number;
    stats: { percentageSaved: number; processingTime: number; presetUsed: string };
  } | null>(null);

  const handleCompress = useCallback(async () => {
    if (!file) return;
    setState({ status: "processing", progress: 0, message: "Compressing..." });

    try {
      const buffer = await file.arrayBuffer();
      const compressed = await compress(buffer, {
        preset,
        onProgress: (event) => {
          setState({ status: "processing", progress: event.progress, message: event.message });
        },
      });

      const blob = new Blob([new Uint8Array(compressed.pdf)], { type: "application/pdf" });
      setResult({
        blob,
        originalSize: file.size,
        compressedSize: compressed.stats.compressedSize,
        stats: compressed.stats,
      });
      setState({ status: "done" });
    } catch (err) {
      setState({ status: "error", error: err instanceof Error ? err.message : "Compression failed" });
    }
  }, [file, preset, setState]);

  const handleDownload = useCallback(() => {
    if (!result || !file) return;
    downloadBlob(result.blob, `compressed-${file.name}`);
  }, [result, file]);

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-5">
        <FileUpload
          accept={tool.fileTypes}
          maxSize={tool.maxFileSize}
          file={file}
          preview={preview}
          onDrop={onDrop}
          onInputChange={onInputChange}
          onReset={reset}
          inputRef={inputRef}
        />

        {file && state.status === "idle" && (
          <div className="space-y-5">
            {/* Preset selector */}
            <div>
              <label className="text-sm font-medium block mb-2">
                Compression level
              </label>
              <div className="space-y-2">
                {presets.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPreset(p.id)}
                    className={`w-full text-left p-3 border transition-colors ${
                      preset === p.id
                        ? "border-foreground bg-foreground/5"
                        : "border-border hover:border-foreground/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{p.name}</span>
                      {preset === p.id && (
                        <span className="text-xs text-muted-foreground">Selected</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{p.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <Button onClick={handleCompress} className="w-full bg-foreground text-background hover:bg-foreground/90 h-11 text-sm">
              Compress PDF
            </Button>
          </div>
        )}

        {state.status === "processing" && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{state.message || "Processing..."}</p>
            {state.progress !== undefined && (
              <div className="w-full bg-muted h-1">
                <div
                  className="bg-foreground h-1 transition-all duration-300"
                  style={{ width: `${state.progress}%` }}
                />
              </div>
            )}
          </div>
        )}

        {state.status === "error" && (
          <p className="text-sm text-red-600">{state.error}</p>
        )}

        {state.status === "done" && result && (
          <div className="space-y-4">
            <div className="border border-border p-4">
              <p className="text-sm font-medium mb-2">Result</p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-medium">{formatBytes(result.originalSize)}</p>
                  <p className="text-xs text-muted-foreground">Original</p>
                </div>
                <div>
                  <p className="text-2xl font-medium">{formatBytes(result.compressedSize)}</p>
                  <p className="text-xs text-muted-foreground">Compressed</p>
                </div>
                <div>
                  <p className="text-2xl font-medium">{result.stats.percentageSaved.toFixed(0)}%</p>
                  <p className="text-xs text-muted-foreground">Saved</p>
                </div>
              </div>
            </div>

            <div className="text-xs text-muted-foreground space-y-0.5">
              <p>Preset: {result.stats.presetUsed}</p>
              <p>Processing time: {(result.stats.processingTime / 1000).toFixed(1)}s</p>
            </div>

            <Button onClick={handleDownload} className="w-full bg-foreground text-background hover:bg-foreground/90 h-11 text-sm">
              Download
            </Button>
            <button onClick={reset} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Compress another PDF
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
