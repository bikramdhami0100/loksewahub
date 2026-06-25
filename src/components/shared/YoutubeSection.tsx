"use client";

import { useState, useEffect } from "react";
import { PlayCircle, Loader2, ExternalLink, Calendar, Play } from "lucide-react";
import { useLocale } from "@/providers/locale-provider";
import type { YouTubeVideo } from "@/types/youtube";

interface YoutubeSectionProps {
  query: string;
  playlistId?: string;
  titleEn?: string;
  titleNe?: string;
}

export function YoutubeSection({ query, playlistId, titleEn, titleNe }: YoutubeSectionProps) {
  const { locale } = useLocale();
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const params = new URLSearchParams();
    if (playlistId) {
      params.set("playlistId", playlistId);
    } else {
      params.set("q", query);
    }
    params.set("max", "6");

    fetch(`/api/youtube?${params}`)
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) {
          if (d.success) {
            setVideos(d.data || []);
          } else {
            setError(d.error || "Failed to load videos");
          }
        }
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load videos");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [query, playlistId]);

  const title = locale === "ne" ? titleNe || "सम्बन्धित भिडियोहरू" : titleEn || "Related Videos";

  if (loading) {
    return (
      <section className="mt-12">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <PlayCircle className="h-5 w-5 text-red-500" />
          {title}
        </h2>
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mt-12">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <PlayCircle className="h-5 w-5 text-red-500" />
          {title}
        </h2>
        <p className="text-sm text-muted-foreground">
          {locale === "ne"
            ? "भिडियोहरू लोड गर्न सकिएन। कृपया YOUTUBE_API_KEY कन्फिगर गर्नुहोस्।"
            : "Videos unavailable. Please configure YOUTUBE_API_KEY in your environment."}
        </p>
      </section>
    );
  }

  if (videos.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <PlayCircle className="h-5 w-5 text-red-500" />
        {title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <a
            key={video.id}
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border bg-card overflow-hidden hover:shadow-md transition-all hover:border-red-200 dark:hover:border-red-900"
          >
            <div className="relative aspect-video bg-muted overflow-hidden">
              {video.thumbnail ? (
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <Play className="h-8 w-8" />
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors">
                <div className="h-12 w-12 rounded-full bg-red-600/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="h-5 w-5 text-white ml-0.5" />
                </div>
              </div>
            </div>
            <div className="p-3">
              <h3 className="text-sm font-medium line-clamp-2 group-hover:text-red-600 transition-colors">
                {video.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{video.channelTitle}</p>
              <div className="flex items-center gap-2 mt-2 text-[10px] text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                <ExternalLink className="h-3 w-3 ml-auto" />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
