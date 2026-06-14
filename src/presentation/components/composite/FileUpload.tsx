"use client";

import { useCallback } from "react";
import { formatBytes } from "@/lib/utils";

interface FileUploadProps {
  accept: string[];
  maxSize: number;
  file: File | null;
  preview: string | null;
  onDrop: (e: React.DragEvent) => void;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export function FileUpload({
  accept,
  maxSize,
  file,
  preview,
  onDrop,
  onInputChange,
  onReset,
  inputRef,
}: FileUploadProps) {
  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  if (file) {
    return (
      <div className="glass rounded-xl p-4">
        <div className="flex items-center gap-4">
          {preview && (
            <img
              src={preview}
              alt={file.name}
              className="w-16 h-16 object-cover"
            />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{file.name}</p>
            <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
          </div>
          <button
            onClick={onReset}
            className="border border-border rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-foreground/30 transition-colors cursor-pointer"
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept.join(",")}
        onChange={onInputChange}
        className="hidden"
      />
      <p className="text-sm font-medium">
        Drop a file here, or <span className="underline">browse</span>
      </p>
      <p className="text-xs text-muted-foreground mt-1">
        Max {formatBytes(maxSize)}
      </p>
    </div>
  );
}
