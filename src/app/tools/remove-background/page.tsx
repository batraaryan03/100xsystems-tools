"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/presentation/components/composite/FileUpload";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { useFileUpload } from "@/application/hooks/useFileUpload";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "remove-background")!;

export default function RemoveBackgroundPage() {
  const { file, preview, state, setState, onDrop, onInputChange, reset, inputRef } =
    useFileUpload(tool.fileTypes, tool.maxFileSize);
  const [result, setResult] = useState<string | null>(null);

  const handleRemoveBg = useCallback(async () => {
    if (!file) return;
    setState({ status: "processing", progress: 0, message: "Loading model..." });

    try {
      const { pipeline } = await import("@xenova/transformers");

      setState({ status: "processing", progress: 20, message: "Processing..." });

      const segmenter = await pipeline("image-segmentation", "Xenova/modnet");

      setState({ status: "processing", progress: 50, message: "Removing background..." });

      const url = URL.createObjectURL(file);
      const output = await segmenter(url);

      setState({ status: "processing", progress: 80, message: "Generating..." });

      if (output && output.length > 0 && output[0].mask) {
        const img = new Image();
        img.src = url;
        await new Promise<void>((resolve) => { img.onload = () => resolve(); });

        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d")!;

        ctx.drawImage(img, 0, 0);

        const maskData = output[0].mask.data;
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < maskData.length; i++) {
          imageData.data[i * 4 + 3] = Math.round(maskData[i] * 255);
        }
        ctx.putImageData(imageData, 0, 0);

        setResult(canvas.toDataURL("image/png"));
        URL.revokeObjectURL(url);
      }

      setState({ status: "done" });
    } catch (err) {
      setState({
        status: "error",
        error: err instanceof Error ? err.message : "Failed. Browser may not support WebGPU.",
      });
    }
  }, [file, setState]);

  const handleDownload = useCallback(() => {
    if (!result || !file) return;
    const link = document.createElement("a");
    link.href = result;
    link.download = `no-bg-${file.name.replace(/\.[^.]+$/, "")}.png`;
    link.click();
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
          <button
            onClick={handleRemoveBg}
            className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
          >
            Remove Background
          </button>
        )}

        {state.status === "processing" && (
          <div className="glass rounded-xl p-4 space-y-3">
            <p className="text-sm text-muted-foreground">{state.message || "Processing..."}</p>
            {state.progress !== undefined && (
              <div className="w-full bg-border/50 rounded-full h-1.5">
                <div
                  className="bg-foreground h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${state.progress}%` }}
                />
              </div>
            )}
          </div>
        )}

        {state.status === "error" && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-red-600">{state.error}</p>
          </div>
        )}

        {state.status === "done" && result && (
          <div className="space-y-4">
            <div className="glass rounded-2xl overflow-hidden bg-[repeating-conic-gradient(#e4e4e7_0%_25%,#f0f0f3_0%_50%)] bg-[length:16px_16px]">
              <img src={result} alt="No background" className="w-full h-auto" />
            </div>
            <button
              onClick={handleDownload}
              className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
            >
              Download PNG
            </button>
            <button onClick={reset} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Process another
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
