export type ChannelMode = 'single' | 'playlist';

export interface PlaylistItem {
  id: string;
  title: string;
  url: string;
  durationMinutes: number; // Duration in minutes for simulated 24/7 schedule
}

export interface Channel {
  id: string;
  number: number;
  name: string;
  category: string;
  description: string;
  mode: ChannelMode;
  singleUrl: string;
  playlist: PlaylistItem[];
  badge?: string; // e.g. "EN VIVO", "HD", "24/7"
  isLive?: boolean;
}

export type VideoType = 'okru' | 'youtube' | 'vimeo' | 'direct_video' | 'iframe';

export interface ParsedVideoUrl {
  type: VideoType;
  embedUrl: string;
  rawUrl: string;
  isValid: boolean;
}
