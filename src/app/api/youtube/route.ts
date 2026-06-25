import { NextRequest, NextResponse } from "next/server";
import { searchVideos, getPlaylistItems } from "@/lib/youtube";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");
  const playlistId = searchParams.get("playlistId");
  const max = Math.min(Number(searchParams.get("max")) || 6, 20);

  try {
    if (playlistId) {
      const videos = await getPlaylistItems(playlistId, max);
      return NextResponse.json({ success: true, data: videos });
    }

    if (!query) {
      return NextResponse.json({ success: false, error: "Query parameter 'q' is required" }, { status: 400 });
    }

    const videos = await searchVideos(query, max);
    return NextResponse.json({ success: true, data: videos });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch YouTube videos";
    console.error("YouTube API error:", message);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
