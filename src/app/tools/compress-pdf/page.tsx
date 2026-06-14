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

export default function CompressPDFPage() {
  const { file, preview, state, setState, onDrop, onInputChange, reset, inputRef } =
    useFileUpload(tool.fileTypes, tool.maxFileSize);
  const [result, setResult] = useState<{ blob: Blob; originalSize: number; compressedSize: number } | null>(null);

  const handleCompress = useCallback(async () => {
    if (!file) return;
    setState({ status: "processing", progress: 0, message: "Compressing..." });

    try {
      const buffer = await file.arrayBuffer();
      const compressed = await compress(buffer, {
        preset: "balanced",
        onProgress: (event) => {
          setState({ status: "processing", progress: event.progress, message: event.message });
        },
      });

      const blob = new Blob([new Uint8Array(compressed.pdf)], { type: "application/pdf" });
      setResult({
        blob,
        originalSize: file.size,
        compressedSize: compressed.stats.compressedSize,
      });
      setState({ status: "done" });
    } catch (err) {
      setState({ status: "error", error: err instanceof Error ? err.message : "Compression failed" });
    }
  }, [file, setState]);

  const handleDownload = useCallback(() => {
    if (!result || !file) return;
    downloadBlob(result.blob, `compressed-${file.name}`);
  }, [result, file]);

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-4">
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
          <Button onClick={handleCompress} className="w-full bg-foreground text-background hover:bg-foreground/90 h-9 text-xs">
            Compress
          </Button>
        )}

        {state.status === "processing" && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">{state.message || "Processing..."}</p>
            {state.progress !== undefined && (
              <div className="w-full bg-muted h-0.5">
                <div
                  className="bg-foreground h-0.5 transition-all duration-300"
                  style={{ width: `${state.progress}%` }}
                />
              </div>
            )}
          </div>
        )}

        {state.status === "error" && (
          <p className="text-xs text-red-600">{state.error}</p>
        )}

        {state.status === "done" && result && (
          <div className="space-y-3">
            <div className="text-xs space-y-0.5">
              <p>Original: {formatBytes(result.originalSize)}</p>
              <p>Compressed: {formatBytes(result.compressedSize)}</p>
              <p className="font-medium">
                Saved {((1 - result.compressedSize / result.originalSize) * 100).toFixed(1)}%
              </p>
            </div>
            <Button onClick={handleDownload} className="w-full bg-foreground text-background hover:bg-foreground/90 h-9 text-xs">
              Download
            </Button>
            <button onClick={reset} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Compress another
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
