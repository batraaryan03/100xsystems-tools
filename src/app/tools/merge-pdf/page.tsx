"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";
import { formatBytes, downloadBlob } from "@/lib/utils";
import { PDFDocument } from "pdf-lib";

const tool = tools.find((t) => t.slug === "merge-pdf")!;

export default function MergePDFPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [state, setState] = useState<{ status: string; message?: string; error?: string }>({ status: "idle" });
  const [result, setResult] = useState<{ blob: Blob; totalPages: number } | null>(null);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files).filter(
      (f) => f.type === "application/pdf"
    );
    setFiles((prev) => [...prev, ...dropped]);
  }, []);

  const onInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []).filter(
      (f) => f.type === "application/pdf"
    );
    setFiles((prev) => [...prev, ...selected]);
    e.target.value = "";
  }, []);

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleMerge = useCallback(async () => {
    if (files.length < 2) return;
    setState({ status: "processing", message: "Merging..." });

    try {
      const mergedPdf = await PDFDocument.create();
      let totalPages = 0;

      for (const file of files) {
        const buffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(buffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => {
          mergedPdf.addPage(page);
          totalPages++;
        });
      }

      const mergedBytes = await mergedPdf.save();
      const blob = new Blob([new Uint8Array(mergedBytes)], { type: "application/pdf" });
      setResult({ blob, totalPages });
      setState({ status: "done" });
    } catch (err) {
      setState({ status: "error", error: err instanceof Error ? err.message : "Merge failed" });
    }
  }, [files]);

  const handleDownload = useCallback(() => {
    if (!result) return;
    downloadBlob(result.blob, "merged.pdf");
  }, [result]);

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-4">
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border border-dashed border-border p-10 text-center hover:border-foreground/30 transition-colors cursor-pointer"
        >
          <input
            type="file"
            accept="application/pdf"
            multiple
            onChange={onInputChange}
            className="hidden"
            id="merge-pdf-input"
          />
          <label htmlFor="merge-pdf-input" className="cursor-pointer">
            <p className="text-sm">
              Drop PDFs here, or <span className="underline">browse</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">Select 2 or more</p>
          </label>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((file, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-border">
                <span className="text-xs text-muted-foreground">{i + 1}.</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
                </div>
                <button onClick={() => removeFile(i)} className="text-xs text-muted-foreground hover:text-foreground">
                  remove
                </button>
              </div>
            ))}
            <Button
              onClick={handleMerge}
              disabled={files.length < 2 || state.status === "processing"}
              className="w-full bg-foreground text-background hover:bg-foreground/90 h-9 text-xs"
            >
              Merge {files.length} PDFs
            </Button>
          </div>
        )}

        {state.status === "error" && (
          <p className="text-xs text-red-600">{state.error}</p>
        )}

        {state.status === "done" && result && (
          <div className="space-y-3">
            <p className="text-xs">
              {result.totalPages} pages — {formatBytes(result.blob.size)}
            </p>
            <Button onClick={handleDownload} className="w-full bg-foreground text-background hover:bg-foreground/90 h-9 text-xs">
              Download
            </Button>
            <button onClick={() => { setFiles([]); setResult(null); setState({ status: "idle" }); }} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Merge more
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
