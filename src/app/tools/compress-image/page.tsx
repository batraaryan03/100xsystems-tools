"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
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
      <div className="space-y-6">
        {/* Upload Area — Highlighted */}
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
          <div className="space-y-5">
            {/* Target file size */}
            <div className="glass rounded-xl p-4">
              <label className="text-sm font-medium block mb-1">Target file size</label>
              <p className="text-xs text-muted-foreground mb-3">Maximum output size in megabytes.</p>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={maxSizeMB}
                  onChange={(e) => setMaxSizeMB(Number(e.target.value))}
                  className="flex-1 h-1.5 bg-border/50 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md"
                />
                <span className="text-sm font-mono w-16 text-right glass rounded-lg px-2 py-1">{maxSizeMB} MB</span>
              </div>
            </div>

            {/* Max resolution */}
            <div className="glass rounded-xl p-4">
              <label className="text-sm font-medium block mb-1">Max resolution</label>
              <p className="text-xs text-muted-foreground mb-3">Images larger than this will be scaled down.</p>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="4096"
                  step="64"
                  value={maxWidthOrHeight}
                  onChange={(e) => setMaxWidthOrHeight(Number(e.target.value))}
                  className="flex-1 h-1.5 bg-border/50 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md"
                  disabled={alwaysKeepResolution}
                />
                <span className="text-sm font-mono w-20 text-right glass rounded-lg px-2 py-1">
                  {maxWidthOrHeight === 0 ? "Original" : `${maxWidthOrHeight}px`}
                </span>
              </div>
            </div>

            {/* Quality */}
            <div className="glass rounded-xl p-4">
              <label className="text-sm font-medium block mb-1">Quality</label>
              <p className="text-xs text-muted-foreground mb-3">JPEG/WebP quality from 0.1 (worst) to 1.0 (best).</p>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={initialQuality}
                  onChange={(e) => setInitialQuality(Number(e.target.value))}
                  className="flex-1 h-1.5 bg-border/50 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md"
                />
                <span className="text-sm font-mono w-12 text-right glass rounded-lg px-2 py-1">{Math.round(initialQuality * 100)}%</span>
              </div>
            </div>

            {/* Output format */}
            <div className="glass rounded-xl p-4">
              <label className="text-sm font-medium block mb-2">Output format</label>
              <div className="flex gap-2">
                {[
                  { value: "image/jpeg", label: "JPEG" },
                  { value: "image/png", label: "PNG" },
                  { value: "image/webp", label: "WebP" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setFileType(opt.value)}
                    className={`px-4 py-2 text-xs rounded-xl transition-all ${
                      fileType === opt.value
                        ? "border-foreground bg-foreground/5 font-medium"
                        : "border-border hover:border-foreground/30"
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

            <button
              onClick={handleCompress}
              className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
            >
              Compress Image
            </button>
          </div>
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
            <div className="glass rounded-2xl p-6">
              <p className="text-sm font-medium mb-3">Result</p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-semibold">{formatBytes(result.originalSize)}</p>
                  <p className="text-xs text-muted-foreground">Original</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold">{formatBytes(result.compressedSize)}</p>
                  <p className="text-xs text-muted-foreground">Compressed</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold">
                    {((1 - result.compressedSize / result.originalSize) * 100).toFixed(0)}%
                  </p>
                  <p className="text-xs text-muted-foreground">Saved</p>
                </div>
              </div>
            </div>

            {preview && (
              <div className="grid grid-cols-2 gap-4">
                <div className="glass rounded-xl overflow-hidden">
                  <p className="text-xs text-muted-foreground p-2 text-center">Before</p>
                  <img src={preview} alt="Original" className="w-full" />
                </div>
                <div className="glass rounded-xl overflow-hidden">
                  <p className="text-xs text-muted-foreground p-2 text-center">After</p>
                  <img src={URL.createObjectURL(result.blob)} alt="Compressed" className="w-full" />
                </div>
              </div>
            )}

            <button
              onClick={handleDownload}
              className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
            >
              Download
            </button>
            <button onClick={reset} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Compress another image
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
