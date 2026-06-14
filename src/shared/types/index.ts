export type ToolCategory = "pdf" | "image" | "ai" | "developer" | "youtube" | "text";

export interface Tool {
  slug: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
  href: string;
  relatedSlugs: string[];
  fileTypes: string[];
  maxFileSize: number;
}

export interface ToolSeo {
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  longDescription: string;
  howItWorks: { step: string; detail: string }[];
  faq: { q: string; a: string }[];
  relatedContent: string;
}

export interface FileResult {
  blob: Blob;
  filename: string;
  originalSize: number;
  processedSize: number;
}

export interface ProcessingState {
  status: "idle" | "processing" | "done" | "error";
  progress?: number;
  message?: string;
  error?: string;
}
