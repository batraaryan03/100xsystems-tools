"use client";

import { useState, useCallback, useRef } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";
import { downloadBlob } from "@/lib/utils";

const tool = tools.find((t) => t.slug === "social-media-resizer")!;

const presets = [
  { name: "Instagram Post", width: 1080, height: 1080 },
  { name: "Instagram Story", width: 1080, height: 1920 },
  { name: "LinkedIn Post", width: 1200, height: 627 },
  { name: "Twitter Post", width: 1600, height: 900 },
  { name: "Facebook Cover", width: 820, height: 312 },
  { name: "YouTube Thumbnail", width: 1280, height: 720 },
  { name: "Profile Picture", width: 400, height: 400 },
];

export default function SocialMediaResizerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  };

  const handleResize = useCallback(async () => {
    if (!file) return;
    const preset = presets[selectedPreset];

    const img = new Image();
    img.src = preview!;
    await new Promise<void>((resolve) => { img.onload = () => resolve(); });

    const canvas = document.createElement("canvas");
    canvas.width = preset.width;
    canvas.height = preset.height;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, preset.width, preset.height);

    const scale = Math.min(preset.width / img.width, preset.height / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    const x = (preset.width - w) / 2;
    const y = (preset.height - h) / 2;
    ctx.drawImage(img, x, y, w, h);

    setResult(canvas.toDataURL("image/png"));
  }, [file, preview, selectedPreset]);

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result;
    a.download = `resized-${presets[selectedPreset].name.toLowerCase().replace(/\s+/g, "-")}.png`;
    a.click();
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div
          className="border-2 border-dashed border-border rounded-xl p-10 text-center hover:border-foreground/30 transition-colors cursor-pointer"
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="hidden"
          />
          {preview ? (
            <img src={preview} alt="Preview" className="max-h-40 mx-auto rounded-lg" />
          ) : (
            <>
              <p className="text-sm font-medium">Drop an image or <span className="underline">browse</span></p>
              <p className="text-xs text-muted-foreground mt-1">JPG, PNG, WebP</p>
            </>
          )}
        </div>

        {file && (
          <div className="space-y-4">
            <p className="text-sm font-medium">Choose a size</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedPreset(i)}
                  className={`p-3 text-left rounded-xl border transition-all ${
                    selectedPreset === i
                      ? "border-foreground bg-foreground/5"
                      : "border-border hover:border-foreground/30"
                  }`}
                >
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.width}×{p.height}</p>
                </button>
              ))}
            </div>

            <button
              onClick={handleResize}
              className="w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all"
            >
              Resize
            </button>
          </div>
        )}

        {result && (
          <div className="space-y-3">
            <p className="text-sm font-medium">Result</p>
            <div className="glass rounded-xl p-4">
              <img src={result} alt="Resized" className="max-w-full mx-auto rounded-lg" />
            </div>
            <button
              onClick={handleDownload}
              className="w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all"
            >
              Download
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
