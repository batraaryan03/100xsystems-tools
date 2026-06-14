"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileUpload } from "@/presentation/components/composite/FileUpload";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { useFileUpload } from "@/application/hooks/useFileUpload";
import { tools } from "@/application/constants/tools";
import { formatBytes, downloadBlob } from "@/lib/utils";
import { PDFDocument } from "pdf-lib";

const tool = tools.find((t) => t.slug === "split-pdf")!;

export default function SplitPDFPage() {
  const { file, preview, state, setState, onDrop, onInputChange, reset, inputRef } =
    useFileUpload(tool.fileTypes, tool.maxFileSize);
  const [pageRange, setPageRange] = useState("");
  const [totalPages, setTotalPages] = useState(0);
  const [result, setResult] = useState<Blob | null>(null);

  const handleLoad = useCallback(async () => {
    if (!file) return;
    try {
      const buffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(buffer);
      setTotalPages(pdf.getPageCount());
      setState({ status: "done" });
    } catch {
      setState({ status: "error", error: "Failed to load PDF" });
    }
  }, [file, setState]);

  const parsePages = useCallback(
    (range: string): number[] => {
      const pages: number[] = [];
      const parts = range.split(",").map((s) => s.trim());
      for (const part of parts) {
        if (part.includes("-")) {
          const [start, end] = part.split("-").map(Number);
          for (let i = start; i <= end && i <= totalPages; i++) {
            if (i > 0) pages.push(i - 1);
          }
        } else {
          const n = Number(part);
          if (n > 0 && n <= totalPages) pages.push(n - 1);
        }
      }
      return [...new Set(pages)];
    },
    [totalPages]
  );

  const handleSplit = useCallback(async () => {
    if (!file || !pageRange) return;
    const pages = parsePages(pageRange);
    if (pages.length === 0) {
      setState({ status: "error", error: "No valid pages" });
      return;
    }

    setState({ status: "processing", message: "Splitting..." });

    try {
      const buffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(buffer);
      const newPdf = await PDFDocument.create();
      const copiedPages = await newPdf.copyPages(pdf, pages);
      copiedPages.forEach((page) => newPdf.addPage(page));

      const bytes = await newPdf.save();
      setResult(new Blob([new Uint8Array(bytes)], { type: "application/pdf" }));
      setState({ status: "done" });
    } catch (err) {
      setState({ status: "error", error: err instanceof Error ? err.message : "Split failed" });
    }
  }, [file, pageRange, parsePages, setState]);

  const handleDownload = useCallback(() => {
    if (!result || !file) return;
    downloadBlob(result, `split-${file.name}`);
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
            onClick={handleLoad}
            className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
          >
            Load PDF
          </button>
        )}

        {totalPages > 0 && !result && state.status !== "processing" && (
          <div className="space-y-4">
            <div className="glass rounded-xl p-4">
              <p className="text-sm text-muted-foreground mb-3">
                {totalPages} pages. Enter pages (e.g. 1,3,5-8).
              </p>
              <Input
                placeholder="1,3,5-8"
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                className="bg-transparent border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
            </div>
            <button
              onClick={handleSplit}
              className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
            >
              Extract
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
              <p className="text-2xl font-semibold">{formatBytes(result.size)}</p>
            </div>
            <button
              onClick={handleDownload}
              className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-medium hover:bg-foreground/90 transition-all duration-200"
            >
              Download
            </button>
            <button onClick={reset} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Split another
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
