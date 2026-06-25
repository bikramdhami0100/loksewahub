import type { YouTubeVideo } from "@/types/youtube";

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";
const MAX_RESULTS = 6;

function getApiKey(): string {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) {
    throw new Error("YOUTUBE_API_KEY is not configured");
  }
  return key;
}

async function youtubeFetch(url: string): Promise<Record<string, unknown>> {
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) {
    const reason = (data as Record<string, unknown>)?.error
      ? JSON.stringify((data as Record<string, Record<string, unknown>>).error)
      : `HTTP ${res.status}`;
    throw new Error(`YouTube API error: ${reason}`);
  }
  return data;
}

export async function searchVideos(query: string, maxResults = MAX_RESULTS): Promise<YouTubeVideo[]> {
  const apiKey = getApiKey();
  const url = `${YOUTUBE_API_BASE}/search?part=snippet&q=${encodeURIComponent(query)}&maxResults=${maxResults}&type=video&key=${apiKey}`;

  const data = await youtubeFetch(url);
  return (data.items as Record<string, unknown>[] || []).map((item: Record<string, unknown>) => ({
    id: (item.id as Record<string, string>)?.videoId || "",
    title: (item.snippet as Record<string, string>)?.title || "",
    description: (item.snippet as Record<string, string>)?.description || "",
    thumbnail: (item.snippet as Record<string, Record<string, Record<string, string>>>)?.thumbnails?.high?.url
      || (item.snippet as Record<string, Record<string, Record<string, string>>>)?.thumbnails?.medium?.url
      || "",
    channelTitle: (item.snippet as Record<string, string>)?.channelTitle || "",
    publishedAt: (item.snippet as Record<string, string>)?.publishedAt || "",
    url: `https://www.youtube.com/watch?v=${(item.id as Record<string, string>)?.videoId || ""}`,
  }));
}

export async function getPlaylistItems(playlistId: string, maxResults = MAX_RESULTS): Promise<YouTubeVideo[]> {
  const apiKey = getApiKey();
  const url = `${YOUTUBE_API_BASE}/playlistItems?part=snippet&playlistId=${playlistId}&maxResults=${maxResults}&key=${apiKey}`;

  const data = await youtubeFetch(url);
  return (data.items as Record<string, unknown>[] || []).map((item: Record<string, unknown>) => ({
    id: (item.snippet as Record<string, Record<string, string>>)?.resourceId?.videoId || "",
    title: (item.snippet as Record<string, string>)?.title || "",
    description: (item.snippet as Record<string, string>)?.description || "",
    thumbnail: (item.snippet as Record<string, Record<string, Record<string, string>>>)?.thumbnails?.high?.url
      || (item.snippet as Record<string, Record<string, Record<string, string>>>)?.thumbnails?.medium?.url
      || "",
    channelTitle: (item.snippet as Record<string, string>)?.channelTitle || "",
    publishedAt: (item.snippet as Record<string, string>)?.publishedAt || "",
    url: `https://www.youtube.com/watch?v=${(item.snippet as Record<string, Record<string, string>>)?.resourceId?.videoId || ""}&list=${playlistId}`,
  }));
}
