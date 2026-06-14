"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";

const tool = tools.find((t) => t.slug === "youtube-banner")!;

function extractChannelHandle(url: string): string | null {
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

export default function YoutubeBannerPage() {
  const [url, setUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [channelName, setChannelName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleExtract = async () => {
    setError("");
    setBannerUrl("");
    setLogoUrl("");
    const handle = extractChannelHandle(url.trim());
    if (!handle) {
      setError("Invalid channel URL.");
      return;
    }

    setLoading(true);
    try {
      const channelUrl = url.startsWith("http") ? url : `https://www.youtube.com/@${handle}`;
      const response = await fetch(channelUrl);
      const html = await response.text();

      const titleMatch = html.match(/"channelMetadataRenderer":\s*\{[^}]*"title":\s*"([^"]+)"/);
      if (titleMatch) setChannelName(titleMatch[1]);

      // Try to extract banner from page data
      const bannerMatch = html.match(/"banner":\s*\{[^}]*"url":\s*"([^"]+)"/);
      if (bannerMatch) {
        setBannerUrl(bannerMatch[1].replace(/\\u0026/g, "&"));
      }

      const logoMatch = html.match(/"avatar":\s*\{[^}]*"url":\s*"([^"]+)"/);
      if (logoMatch) {
        setLogoUrl(logoMatch[1].replace(/\\u0026/g, "&"));
      }

      if (!bannerMatch && !logoMatch) {
        // Try alternative extraction
        const thumbMatch = html.match(/"thumbnails":\s*\[\s*\{[^}]*"url":\s*"([^"]+)"[^}]*\}/);
        if (thumbMatch) {
          setLogoUrl(thumbMatch[1].replace(/\\u0026/g, "&"));
        } else {
          setError("Could not find banner or logo. Try a different channel URL.");
        }
      }
    } catch {
      setError("Could not extract channel assets. Check the URL.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (imgUrl: string, filename: string) => {
    try {
      const response = await fetch(imgUrl);
      const blob = await response.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
    } catch {
      window.open(imgUrl, "_blank");
    }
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
            {loading ? "Extracting..." : "Get Assets"}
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

        {bannerUrl && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Banner</p>
            <div className="glass rounded-xl overflow-hidden">
              <img src={bannerUrl} alt="Channel banner" className="w-full" />
            </div>
            <button
              onClick={() => handleDownload(bannerUrl, "banner.jpg")}
              className="w-full bg-foreground text-background rounded-xl py-2.5 text-sm font-medium hover:bg-foreground/90 transition-all"
            >
              Download Banner
            </button>
          </div>
        )}

        {logoUrl && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Profile Picture</p>
            <div className="glass rounded-xl p-4 flex justify-center">
              <img src={logoUrl} alt="Channel logo" className="w-24 h-24 rounded-full" />
            </div>
            <button
              onClick={() => handleDownload(logoUrl, "logo.jpg")}
              className="w-full bg-foreground text-background rounded-xl py-2.5 text-sm font-medium hover:bg-foreground/90 transition-all"
            >
              Download Logo
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
