"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "youtube-description")!;

function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export default function YoutubeDescriptionPage() {
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleExtract = async () => {
    setError("");
    setDescription("");
    const id = extractVideoId(url.trim());
    if (!id) {
      setError("Invalid YouTube URL.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
      if (!response.ok) throw new Error("Video not found");
      const data = await response.json();
      setVideoTitle(data.title || "Unknown Video");

      const pageResponse = await fetch(`https://www.youtube.com/watch?v=${id}`);
      const html = await pageResponse.text();
      const descMatch = html.match(/"shortDescription":\s*"([\s\S]*?)"/);
      if (descMatch) {
        const desc = descMatch[1].replace(/\\n/g, "\n").replace(/\\"/g, '"');
        setDescription(desc);
      } else {
        setError("Could not extract description.");
      }
    } catch {
      setError("Could not extract description. The video may be private.");
    } finally {
      setLoading(false);
    }
  };

  const copyAll = () => {
    navigator.clipboard.writeText(description);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div className="glass rounded-xl p-6">
          <label className="text-sm font-medium block mb-2">Paste a YouTube video URL</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-foreground/30 transition-colors"
            onKeyDown={(e) => e.key === "Enter" && handleExtract()}
          />
          <button
            onClick={handleExtract}
            disabled={!url.trim() || loading}
            className="mt-3 w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all disabled:opacity-50"
          >
            {loading ? "Extracting..." : "Extract Description"}
          </button>
        </div>

        {error && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {videoTitle && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm font-medium">{videoTitle}</p>
          </div>
        )}

        {description && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Description</p>
              <button
                onClick={copyAll}
                className="bg-foreground text-background rounded-lg px-4 py-2 text-xs font-medium hover:bg-foreground/90 transition-all"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <div className="glass rounded-xl p-4">
              <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-sans">{description}</pre>
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
