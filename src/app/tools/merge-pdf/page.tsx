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
      <div className="space-y-6">
        {/* Upload Area */}
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          className="neu-convex rounded-3xl p-12 text-center cursor-pointer hover:shadow-lg transition-all duration-300 group"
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
            <div className="neu-pressed rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
              </svg>
            </div>
            <p className="text-sm font-medium">
              Drop PDFs here, or <span className="underline">browse</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">Select 2 or more</p>
          </label>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((file, i) => (
              <div key={i} className="glass rounded-xl p-3 flex items-center gap-3">
                <span className="text-xs text-muted-foreground font-mono">{i + 1}.</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
                </div>
                <button onClick={() => removeFile(i)} className="glass rounded-lg px-2 py-1 text-xs text-muted-foreground hover:text-foreground">
                  remove
                </button>
              </div>
            ))}
            <button
              onClick={handleMerge}
              disabled={files.length < 2 || state.status === "processing"}
              className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200 disabled:opacity-50"
            >
              Merge {files.length} PDFs
            </button>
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
              <p className="text-2xl font-semibold">{result.totalPages} pages</p>
              <p className="text-xs text-muted-foreground mt-1">{formatBytes(result.blob.size)}</p>
            </div>
            <button
              onClick={handleDownload}
              className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
            >
              Download
            </button>
            <button onClick={() => { setFiles([]); setResult(null); setState({ status: "idle" }); }} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Merge more
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
