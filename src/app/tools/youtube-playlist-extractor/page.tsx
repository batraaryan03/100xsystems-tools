"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "youtube-playlist-extractor")!;

function extractPlaylistId(url: string): string | null {
  const match = url.match(/[?&]list=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

export default function YoutubePlaylistExtractorPage() {
  const [url, setUrl] = useState("");
  const [videos, setVideos] = useState<{ title: string; id: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleExtract = async () => {
    setError("");
    setVideos([]);
    const playlistId = extractPlaylistId(url.trim());
    if (!playlistId) {
      setError("Invalid playlist URL. Make sure it contains ?list=...");
      return;
    }

    setLoading(true);
    try {
      // Use oEmbed to get playlist info, then scrape the page
      const pageUrl = `https://www.youtube.com/playlist?list=${playlistId}`;
      const response = await fetch(pageUrl);
      const html = await response.text();

      // Try to extract video data from the page's initial data
      const dataMatch = html.match(/var ytInitialData\s*=\s*(\{.*?\});\s*<\/script>/s);
      if (dataMatch) {
        const data = JSON.parse(dataMatch[1]);
        const contents = data?.contents?.twoColumnBrowseResultsRenderer?.tabs?.[0]?.tabRenderer?.content?.sectionListRenderer?.contents?.[0]?.itemSectionRenderer?.contents?.[0]?.playlistVideoListRenderer?.contents;
        if (contents) {
          const found: { title: string; id: string }[] = [];
          for (const item of contents) {
            const video = item.playlistVideoRenderer;
            if (video) {
              found.push({
                title: video.title?.runs?.[0]?.text || "Unknown",
                id: video.videoId || "",
              });
            }
          }
          if (found.length > 0) {
            setVideos(found);
            return;
          }
        }
      }

      // Fallback: try regex extraction
      const videoRegex = /"playlistVideoRenderer":\s*\{[^}]*"videoId":\s*"([^"]+)"[^}]*"title":\s*\{[^}]*"runs":\s*\[\s*\{[^}]*"text":\s*"([^"]+)"/g;
      const found: { title: string; id: string }[] = [];
      let match;
      while ((match = videoRegex.exec(html)) !== null) {
        found.push({ id: match[1], title: match[2] });
      }

      if (found.length === 0) {
        setError("No videos found. The playlist may be private or empty.");
      } else {
        setVideos(found);
      }
    } catch {
      setError("Could not extract playlist. It may be private.");
    } finally {
      setLoading(false);
    }
  };

  const copyAll = () => {
    const links = videos.map((v) => `https://www.youtube.com/watch?v=${v.id}`).join("\n");
    navigator.clipboard.writeText(links);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div className="glass rounded-xl p-6">
          <label className="text-sm font-medium block mb-2">Paste a YouTube playlist URL</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/playlist?list=PLxxxxxxx"
            className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-foreground/30 transition-colors"
            onKeyDown={(e) => e.key === "Enter" && handleExtract()}
          />
          <button
            onClick={handleExtract}
            disabled={!url.trim() || loading}
            className="mt-3 w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all disabled:opacity-50"
          >
            {loading ? "Extracting..." : "Extract Videos"}
          </button>
        </div>

        {error && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {videos.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">{videos.length} videos found</p>
              <button
                onClick={copyAll}
                className="bg-foreground text-background rounded-lg px-4 py-2 text-xs font-medium hover:bg-foreground/90 transition-all"
              >
                {copied ? "Copied!" : "Copy All Links"}
              </button>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {videos.map((v, i) => (
                <div key={v.id} className="glass rounded-xl p-3 flex items-center gap-3">
                  <span className="text-xs text-muted-foreground font-mono w-6">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{v.title}</p>
                    <p className="text-xs text-muted-foreground">youtube.com/watch?v={v.id}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
