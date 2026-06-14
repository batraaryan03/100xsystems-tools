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
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Width</label>
                <Input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="bg-white border-border h-9 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Height</label>
                <Input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="bg-white border-border h-9 text-sm"
                />
              </div>
            </div>
            <Button onClick={handleResize} className="w-full bg-foreground text-background hover:bg-foreground/90 h-9 text-xs">
              Resize
            </Button>
          </div>
        )}

        {state.status === "processing" && (
          <p className="text-xs text-muted-foreground">{state.message || "Processing..."}</p>
        )}

        {state.status === "error" && (
          <p className="text-xs text-red-600">{state.error}</p>
        )}

        {state.status === "done" && result && (
          <div className="space-y-3">
            <p className="text-xs">
              {width} × {height}px
            </p>
            <Button onClick={handleDownload} className="w-full bg-foreground text-background hover:bg-foreground/90 h-9 text-xs">
              Download
            </Button>
            <button onClick={reset} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Resize another
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
