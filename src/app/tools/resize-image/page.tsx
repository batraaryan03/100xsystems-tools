"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileUpload } from "@/presentation/components/composite/FileUpload";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { useFileUpload } from "@/application/hooks/useFileUpload";
import { tools } from "@/application/constants/tools";
import { downloadBlob } from "@/lib/utils";

const tool = tools.find((t) => t.slug === "resize-image")!;

export default function ResizeImagePage() {
  const { file, preview, state, setState, onDrop, onInputChange, reset, inputRef } =
    useFileUpload(tool.fileTypes, tool.maxFileSize);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [result, setResult] = useState<{ blob: Blob; originalSize: number } | null>(null);

  const handleResize = useCallback(async () => {
    if (!file) return;
    setState({ status: "processing", message: "Resizing..." });

    try {
      const img = new Image();
      const url = URL.createObjectURL(file);
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = url;
      });

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);

      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((b) => resolve(b!), file.type, 0.92);
      });

      setResult({ blob, originalSize: file.size });
      setState({ status: "done" });
    } catch {
      setState({ status: "error", error: "Resize failed" });
    }
  }, [file, width, height, setState]);

  const handleDownload = useCallback(() => {
    if (!result || !file) return;
    const ext = file.name.split(".").pop() || "png";
    downloadBlob(result.blob, `resized-${file.name.replace(/\.[^.]+$/, "")}.${ext}`);
  }, [result, file]);

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div className="">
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
        </div>

        {file && state.status === "idle" && (
          <div className="space-y-4">
            <div className="glass rounded-xl p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Width (px)</label>
                  <Input
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="bg-transparent border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Height (px)</label>
                  <Input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="bg-transparent border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
                  />
                </div>
              </div>
            </div>
            <button
              onClick={handleResize}
              className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
            >
              Resize
            </button>
          </div>
        )}

        {state.status === "processing" && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-muted-foreground">{state.message || "Processing..."}</p>
          </div>
        )}

        {state.status === "error" && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-red-600">{state.error}</p>
          </div>
        )}

        {state.status === "done" && result && (
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6 text-center">
              <p className="text-2xl font-semibold">{width} × {height}px</p>
            </div>
            <button
              onClick={handleDownload}
              className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
            >
              Download
            </button>
            <button onClick={reset} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Resize another
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
