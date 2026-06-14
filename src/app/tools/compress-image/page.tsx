"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileUpload } from "@/presentation/components/composite/FileUpload";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { useFileUpload } from "@/application/hooks/useFileUpload";
import { tools } from "@/application/constants/tools";
import { formatBytes, downloadBlob } from "@/lib/utils";
import imageCompression from "browser-image-compression";

const tool = tools.find((t) => t.slug === "compress-image")!;

export default function CompressImagePage() {
  const { file, preview, state, setState, onDrop, onInputChange, reset, inputRef } =
    useFileUpload(tool.fileTypes, tool.maxFileSize);

  const [maxSizeMB, setMaxSizeMB] = useState(1);
  const [maxWidthOrHeight, setMaxWidthOrHeight] = useState(1920);
  const [initialQuality, setInitialQuality] = useState(0.8);
  const [fileType, setFileType] = useState<string>("image/jpeg");
  const [preserveExif, setPreserveExif] = useState(false);
  const [alwaysKeepResolution, setAlwaysKeepResolution] = useState(false);

  const [result, setResult] = useState<{ blob: Blob; originalSize: number; compressedSize: number } | null>(null);

  const handleCompress = useCallback(async () => {
    if (!file) return;
    setState({ status: "processing", progress: 0, message: "Compressing..." });

    try {
      const compressed = await imageCompression(file, {
        maxSizeMB,
        maxWidthOrHeight: alwaysKeepResolution ? undefined : maxWidthOrHeight,
        useWebWorker: true,
        initialQuality,
        fileType,
        preserveExif,
        alwaysKeepResolution,
        onProgress: (p) => {
          setState({ status: "processing", progress: p, message: "Compressing..." });
        },
      });

      setResult({
        blob: compressed,
        originalSize: file.size,
        compressedSize: compressed.size,
      });
      setState({ status: "done" });
    } catch (err) {
      setState({ status: "error", error: err instanceof Error ? err.message : "Compression failed" });
    }
  }, [file, maxSizeMB, maxWidthOrHeight, initialQuality, fileType, preserveExif, alwaysKeepResolution, setState]);

  const handleDownload = useCallback(() => {
    if (!result || !file) return;
    const ext = fileType.split("/")[1] || "jpg";
    downloadBlob(result.blob, `compressed-${file.name.replace(/\.[^.]+$/, "")}.${ext}`);
  }, [result, file, fileType]);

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
            {/* Target file size */}
            <div>
              <label className="text-sm font-medium block mb-1">
                Target file size
              </label>
              <p className="text-xs text-muted-foreground mb-2">
                Maximum output size in megabytes. The tool will compress until the file is under this limit.
              </p>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={maxSizeMB}
                  onChange={(e) => setMaxSizeMB(Number(e.target.value))}
                  className="flex-1 h-1 bg-muted appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:rounded-full"
                />
                <span className="text-sm font-mono w-16 text-right">{maxSizeMB} MB</span>
              </div>
            </div>

            {/* Max resolution */}
            <div>
              <label className="text-sm font-medium block mb-1">
                Max resolution
              </label>
              <p className="text-xs text-muted-foreground mb-2">
                Images larger than this will be scaled down. Set to 0 to keep original dimensions.
              </p>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="4096"
                  step="64"
                  value={maxWidthOrHeight}
                  onChange={(e) => setMaxWidthOrHeight(Number(e.target.value))}
                  className="flex-1 h-1 bg-muted appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:rounded-full"
                  disabled={alwaysKeepResolution}
                />
                <span className="text-sm font-mono w-20 text-right">
                  {maxWidthOrHeight === 0 ? "Original" : `${maxWidthOrHeight}px`}
                </span>
              </div>
            </div>

            {/* Quality */}
            <div>
              <label className="text-sm font-medium block mb-1">
                Quality
              </label>
              <p className="text-xs text-muted-foreground mb-2">
                JPEG/WebP quality from 0.1 (worst) to 1.0 (best). Lower values = smaller files.
              </p>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={initialQuality}
                  onChange={(e) => setInitialQuality(Number(e.target.value))}
                  className="flex-1 h-1 bg-muted appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:rounded-full"
                />
                <span className="text-sm font-mono w-12 text-right">{Math.round(initialQuality * 100)}%</span>
              </div>
            </div>

            {/* Output format */}
            <div>
              <label className="text-sm font-medium block mb-1">
                Output format
              </label>
              <p className="text-xs text-muted-foreground mb-2">
                Convert to a different format if needed.
              </p>
              <div className="flex gap-2">
                {[
                  { value: "image/jpeg", label: "JPEG" },
                  { value: "image/png", label: "PNG" },
                  { value: "image/webp", label: "WebP" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setFileType(opt.value)}
                    className={`px-3 py-1.5 text-xs border transition-colors ${
                      fileType === opt.value
                        ? "bg-foreground text-background border-foreground"
                        : "border-border text-muted-foreground hover:border-foreground/30"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Options */}
            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={preserveExif}
                  onChange={(e) => setPreserveExif(e.target.checked)}
                  className="w-3.5 h-3.5 accent-foreground"
                />
                Preserve EXIF data
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={alwaysKeepResolution}
                  onChange={(e) => setAlwaysKeepResolution(e.target.checked)}
                  className="w-3.5 h-3.5 accent-foreground"
                />
                Keep original dimensions
              </label>
            </div>

            <Button onClick={handleCompress} className="w-full bg-foreground text-background hover:bg-foreground/90 h-11 text-sm">
              Compress Image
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
                  <p className="text-2xl font-medium">
                    {((1 - result.compressedSize / result.originalSize) * 100).toFixed(0)}%
                  </p>
                  <p className="text-xs text-muted-foreground">Saved</p>
                </div>
              </div>
            </div>

            {preview && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Before</p>
                  <img src={preview} alt="Original" className="w-full border border-border" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">After</p>
                  <img src={URL.createObjectURL(result.blob)} alt="Compressed" className="w-full border border-border" />
                </div>
              </div>
            )}

            <Button onClick={handleDownload} className="w-full bg-foreground text-background hover:bg-foreground/90 h-11 text-sm">
              Download
            </Button>
            <button onClick={reset} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Compress another image
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
