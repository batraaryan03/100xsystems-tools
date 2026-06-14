"use client";

import { useState, useCallback, useRef } from "react";
import type { ProcessingState } from "@/shared/types";

export function useFileUpload(accept: string[], maxSize: number) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [state, setState] = useState<ProcessingState>({ status: "idle" });
  const inputRef = useRef<HTMLInputElement>(null);

  const validate = useCallback(
    (f: File): string | null => {
      if (!accept.includes(f.type) && !accept.some((a) => f.name.endsWith(a.replace("application/", ".").replace("image/", ".")))) {
        return `Invalid file type. Accepted: ${accept.join(", ")}`;
      }
      if (f.size > maxSize) {
        return `File too large. Maximum size: ${(maxSize / 1024 / 1024).toFixed(0)}MB`;
      }
      return null;
    },
    [accept, maxSize]
  );

  const handleFile = useCallback(
    (f: File) => {
      const error = validate(f);
      if (error) {
        setState({ status: "error", error });
        return;
      }
      setFile(f);
      setState({ status: "idle" });

      if (f.type.startsWith("image/")) {
        const url = URL.createObjectURL(f);
        setPreview(url);
      } else {
        setPreview(null);
      }
    },
    [validate]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const f = e.dataTransfer.files[0];
      if (f) handleFile(f);
    },
    [handleFile]
  );

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (f) handleFile(f);
    },
    [handleFile]
  );

  const reset = useCallback(() => {
    setFile(null);
    setPreview(null);
    setState({ status: "idle" });
    if (inputRef.current) inputRef.current.value = "";
  }, []);

  return { file, preview, state, setState, onDrop, onInputChange, reset, inputRef };
}
