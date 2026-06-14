"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "youtube-thumbnail")!;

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

const resolutions = [
  { label: "Max Resolution (1280x720)", key: "maxresdefault" },
  { label: "High Quality (480x360)", key: "hqdefault" },
  { label: "Medium Quality (320x180)", key: "mqdefault" },
  { label: "Standard (640x480)", key: "sddefault" },
  { label: "Default (120x90)", key: "default" },
];

export default function YoutubeThumbnailPage() {
  const [url, setUrl] = useState("");
  const [videoId, setVideoId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleExtract = () => {
    setError("");
    const id = extractVideoId(url.trim());
    if (!id) {
      setError("Invalid YouTube URL. Please paste a valid video link.");
      return;
    }
    setVideoId(id);
  };

  const handleDownload = async (resKey: string) => {
    if (!videoId) return;
    const imgUrl = `https://img.youtube.com/vi/${videoId}/${resKey}.jpg`;
    const response = await fetch(imgUrl);
    const blob = await response.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `thumbnail-${resKey}.jpg`;
    a.click();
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
            disabled={!url.trim()}
            className="mt-3 w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all disabled:opacity-50"
          >
            Get Thumbnails
          </button>
        </div>

        {error && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {videoId && (
          <div className="space-y-3">
            <p className="text-sm font-medium">Available thumbnails</p>
            {resolutions.map((res) => (
              <div key={res.key} className="glass rounded-xl p-4 flex items-center gap-4">
                <img
                  src={`https://img.youtube.com/vi/${videoId}/${res.key}.jpg`}
                  alt={res.label}
                  className="w-32 h-18 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium">{res.label}</p>
                  <p className="text-xs text-muted-foreground">img.youtube.com/vi/{videoId}/{res.key}.jpg</p>
                </div>
                <button
                  onClick={() => handleDownload(res.key)}
                  className="bg-foreground text-background rounded-lg px-4 py-2 text-xs font-medium hover:bg-foreground/90 transition-all"
                >
                  Download
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
