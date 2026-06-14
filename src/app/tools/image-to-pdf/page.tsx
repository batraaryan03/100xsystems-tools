"use client";

import { useState, useCallback, useRef } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";
import { downloadBlob } from "@/lib/utils";

const tool = tools.find((t) => t.slug === "image-to-pdf")!;

export default function ImageToPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((newFiles: FileList | File[]) => {
    const arr = Array.from(newFiles).filter((f) => f.type.startsWith("image/"));
    setFiles((prev) => [...prev, ...arr]);
    arr.forEach((f) => {
      const url = URL.createObjectURL(f);
      setPreviews((prev) => [...prev, url]);
    });
  }, []);

  const removeFile = (index: number) => {
    URL.revokeObjectURL(previews[index]);
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleConvert = async () => {
    if (files.length === 0) return;
    setLoading(true);
    setError("");

    try {
      const { PDFDocument } = await import("pdf-lib");
      const pdf = await PDFDocument.create();

      for (const file of files) {
        const imgBytes = await file.arrayBuffer();
        let img;
        if (file.type === "image/png") {
          img = await pdf.embedPng(imgBytes);
        } else {
          const { default: imageCompression } = await import("browser-image-compression");
          const compressed = await imageCompression(file, { maxSizeMB: 5, maxWidthOrHeight: 2000 });
          const compressedBytes = await compressed.arrayBuffer();
          img = await pdf.embedJpg(compressedBytes);
        }

        const page = pdf.addPage([img.width, img.height]);
        page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
      }

      const pdfBytes = await pdf.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
      downloadBlob(blob, "images.pdf");
    } catch {
      setError("Failed to convert images. Try fewer or smaller images.");
    } finally {
      setLoading(false);
    }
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
            multiple
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
            className="hidden"
          />
          <p className="text-sm font-medium">
            Drop images here, or <span className="underline">browse</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">JPG, PNG, WebP</p>
        </div>

        {files.length > 0 && (
          <div className="space-y-3">
            <p className="text-sm font-medium">{files.length} images selected</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {files.map((f, i) => (
                <div key={i} className="glass rounded-xl overflow-hidden relative group">
                  <img src={previews[i]} alt={f.name} className="w-full h-24 object-cover" />
                  <button
                    onClick={() => removeFile(i)}
                    className="absolute top-1 right-1 bg-foreground/80 text-background rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                  <p className="text-[10px] text-muted-foreground p-1 truncate">{f.name}</p>
                </div>
              ))}
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              onClick={handleConvert}
              disabled={loading}
              className="w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all disabled:opacity-50"
            >
              {loading ? "Converting..." : `Convert to PDF`}
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
