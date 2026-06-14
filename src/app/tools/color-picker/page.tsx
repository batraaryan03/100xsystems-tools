"use client";

import { useState, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/presentation/components/composite/FileUpload";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { useFileUpload } from "@/application/hooks/useFileUpload";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "color-picker")!;

interface ColorInfo {
  hex: string;
  rgb: string;
}

export default function ColorPickerPage() {
  const { file, preview, state, setState, onDrop, onInputChange, reset, inputRef } =
    useFileUpload(tool.fileTypes, tool.maxFileSize);
  const [colors, setColors] = useState<ColorInfo[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleImageLoad = useCallback(() => {
    if (!file) return;
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      imgRef.current = img;
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
    };
    img.src = url;
    setState({ status: "done" });
  }, [file, setState]);

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      const img = imgRef.current;
      if (!canvas || !img) return;

      const rect = canvas.getBoundingClientRect();
      const scaleX = img.width / rect.width;
      const scaleY = img.height / rect.height;
      const x = Math.floor((e.clientX - rect.left) * scaleX);
      const y = Math.floor((e.clientY - rect.top) * scaleY);

      const ctx = canvas.getContext("2d")!;
      const pixel = ctx.getImageData(x, y, 1, 1).data;
      const hex = `#${pixel[0].toString(16).padStart(2, "0")}${pixel[1].toString(16).padStart(2, "0")}${pixel[2].toString(16).padStart(2, "0")}`;
      const rgb = `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`;

      setColors((prev) => [{ hex, rgb }, ...prev].slice(0, 10));
    },
    []
  );

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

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
          onReset={() => { reset(); setColors([]); }}
          inputRef={inputRef}
        />

        {file && state.status === "idle" && (
          <Button onClick={handleImageLoad} className="w-full bg-foreground text-background hover:bg-foreground/90 h-9 text-xs">
            Load
          </Button>
        )}

        {state.status === "done" && (
          <div className="space-y-4">
            <p className="text-xs text-muted-foreground">Click to pick a color.</p>
            <div className="border border-border overflow-hidden">
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                className="max-w-full h-auto cursor-crosshair"
                style={{ maxHeight: "400px", objectFit: "contain" }}
              />
            </div>

            {colors.length > 0 && (
              <div className="space-y-1.5">
                {colors.map((color, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 py-2 border-b border-border"
                  >
                    <div
                      className="w-6 h-6 border border-border shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-xs font-mono">{color.hex}</span>
                    <span className="text-xs text-muted-foreground">{color.rgb}</span>
                    <button
                      onClick={() => copyToClipboard(color.hex, i)}
                      className="ml-auto text-[10px] text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {copiedIndex === i ? "copied" : "copy"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
