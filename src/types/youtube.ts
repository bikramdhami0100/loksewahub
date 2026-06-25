export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  channelTitle: string;
  publishedAt: string;
  url: string;
}

export interface YouTubePlaylist {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  channelTitle: string;
  itemCount: number;
  url: string;
}

export interface SectionResource {
  youtubeQuery: string;
  youtubePlaylistId?: string;
  pdfs: { title: string; url: string; description?: string }[];
  websiteUrl?: string;
  websiteLabel?: string;
}

export type SectionKey =
  | "notices"
  | "syllabus"
  | "notes"
  | "oldQuestions"
  | "currentAffairs"
  | "mockTests"
  | "aiTutor"
  | "psc"
  | "nrb"
  | "nepalPolice";
