export interface ExtractionResult {
  text: string;
  pages: string[];
  pageCount: number;
  filename: string;
  fileSize: number;
}

export interface SummaryResult {
  filename: string;
  original: string;
  summary: string;
  pageCount: number;
  originalWordCount: number;
  summaryWordCount: number;
  chunksProcessed: number;
  genTimeMs: number;
  compressionRatio: number;
}

export interface ModelProgress {
  status: "idle" | "downloading" | "compiling" | "ready" | "error";
  loaded: number;
  total: number;
  currentFile?: string;
  error?: string;
}

export interface ChunkProgress {
  index: number;
  total: number;
  timeMs: number;
  text: string;
}
