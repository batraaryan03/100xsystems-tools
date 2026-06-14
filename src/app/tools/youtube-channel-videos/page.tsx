"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "youtube-channel-videos")!;

function extractChannelId(url: string): string | null {
  const patterns = [
    /youtube\.com\/channel\/([a-zA-Z0-9_-]+)/,
    /youtube\.com\/@([a-zA-Z0-9_.-]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

function isChannelId(id: string): boolean {
  return id.startsWith("UC") && id.length === 24;
}

export default function YoutubeChannelVideosPage() {
  const [url, setUrl] = useState("");
  const [videos, setVideos] = useState<{ title: string; id: string; published: string }[]>([]);
  const [channelName, setChannelName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleExtract = async () => {
    setError("");
    setVideos([]);
    setChannelName("");
    const handle = extractChannelId(url.trim());
    if (!handle) {
      setError("Invalid channel URL. Use a channel or @handle URL.");
      return;
    }

    setLoading(true);
    try {
      let channelId = handle;

      // If it's a @handle, resolve to channel ID via oEmbed
      if (!isChannelId(handle)) {
        const oembedUrl = `https://www.youtube.com/@${handle}`;
        const oembedResponse = await fetch(
          `https://www.youtube.com/oembed?url=${encodeURIComponent(oembedUrl)}&format=json`
        );
        if (oembedResponse.ok) {
          const data = await oembedResponse.json();
          setChannelName(data.author_name || handle);
          // Try to get channel ID from the page
          const pageResponse = await fetch(`https://www.youtube.com/@${handle}`);
          const html = await pageResponse.text();
          const idMatch = html.match(/"externalId":\s*"([^"]+)"/);
          if (idMatch) channelId = idMatch[1];
        }
      }

      // Fetch RSS feed (no CORS issues)
      const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
      const rssResponse = await fetch(rssUrl);
      if (!rssResponse.ok) {
        throw new Error("Could not fetch channel videos. The channel may not exist or may be restricted.");
      }
      const rssText = await rssResponse.text();

      // Parse RSS XML
      const parser = new DOMParser();
      const doc = parser.parseFromString(rssText, "text/xml");
      const feedTitle = doc.querySelector("feed > title")?.textContent;
      if (feedTitle && !channelName) setChannelName(feedTitle);

      const entries = doc.querySelectorAll("entry");
      const found: { title: string; id: string; published: string }[] = [];
      entries.forEach((entry) => {
        const title = entry.querySelector("title")?.textContent || "";
        const videoId = entry.querySelector("id")?.textContent?.split(":").pop() || "";
        const published = entry.querySelector("published")?.textContent?.split("T")[0] || "";
        if (videoId) found.push({ title, id: videoId, published });
      });

      if (found.length === 0) {
        setError("No videos found. The channel may be empty.");
      } else {
        setVideos(found);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not extract videos.");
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
          <label className="text-sm font-medium block mb-2">Paste a YouTube channel URL</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/@channelname"
            className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-foreground/30 transition-colors"
            onKeyDown={(e) => e.key === "Enter" && handleExtract()}
          />
          <button
            onClick={handleExtract}
            disabled={!url.trim() || loading}
            className="mt-3 w-full bg-foreground text-background rounded-xl py-3 text-sm font-medium hover:bg-foreground/90 transition-all disabled:opacity-50"
          >
            {loading ? "Extracting..." : "Get Videos"}
          </button>
        </div>

        {error && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {channelName && (
          <div className="glass rounded-xl p-4">
            <p className="text-sm font-medium">{channelName}</p>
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
                    <p className="text-xs text-muted-foreground">{v.published}</p>
                  </div>
                  <a
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Watch
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
