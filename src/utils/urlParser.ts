import { ParsedVideoUrl, VideoType } from '../types/tv';

/**
 * Intelligent URL parser for video sources with special priority for OK.RU
 */
export function parseVideoUrl(inputUrl: string): ParsedVideoUrl {
  if (!inputUrl) {
    return {
      type: 'iframe',
      embedUrl: '',
      rawUrl: '',
      isValid: false,
    };
  }

  let cleanUrl = inputUrl.trim();

  // If user pasted an iframe embed code, extract the src attribute
  if (cleanUrl.includes('<iframe') && cleanUrl.includes('src=')) {
    const srcMatch = cleanUrl.match(/src=["']([^"']+)["']/i);
    if (srcMatch && srcMatch[1]) {
      cleanUrl = srcMatch[1];
    }
  }

  // Ensure protocol if starting with //
  if (cleanUrl.startsWith('//')) {
    cleanUrl = `https:${cleanUrl}`;
  }

  // 1. Check OK.RU URLs (Special requirement)
  // Matches: ok.ru/video/ID, ok.ru/videoembed/ID, ok.ru/live/ID
  const okRuRegex = /(?:ok\.ru|odnoklassniki\.ru)\/(?:videoembed|video|live)\/([0-9a-zA-Z_-]+)/i;
  const okRuMatch = cleanUrl.match(okRuRegex);

  if (okRuMatch && okRuMatch[1]) {
    const videoId = okRuMatch[1];
    const hasLangEs = cleanUrl.includes('st.lang=es');
    // Create clean embed URL with autoplay=1
    const embedUrl = `https://ok.ru/videoembed/${videoId}?autoplay=1${hasLangEs ? '&st.lang=es' : ''}`;
    return {
      type: 'okru',
      embedUrl,
      rawUrl: cleanUrl,
      isValid: true,
    };
  }

  // 2. Check Direct Video Files (.mp4, .webm, .ogg, .m3u8)
  const isDirectVideo = /\.(mp4|webm|ogg|m3u8)(\?.*)?$/i.test(cleanUrl);
  if (isDirectVideo) {
    return {
      type: 'direct_video',
      embedUrl: cleanUrl,
      rawUrl: cleanUrl,
      isValid: true,
    };
  }

  // 3. Check YouTube URLs
  const ytMatch = cleanUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/i);
  if (ytMatch && ytMatch[1]) {
    const videoId = ytMatch[1];
    // autoplay=1, loop=1, controls=0 to prevent pause if supported, modestbranding
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=0&loop=1&playlist=${videoId}&playsinline=1&rel=0`;
    return {
      type: 'youtube',
      embedUrl,
      rawUrl: cleanUrl,
      isValid: true,
    };
  }

  // 4. Check Vimeo
  const vimeoMatch = cleanUrl.match(/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^\/]*)\/videos\/|album\/(?:\d+)\/video\/|video\/|)(\d+)/i);
  if (vimeoMatch && vimeoMatch[1]) {
    const videoId = vimeoMatch[1];
    const embedUrl = `https://player.vimeo.com/video/${videoId}?autoplay=1&loop=1&controls=0&muted=0`;
    return {
      type: 'vimeo',
      embedUrl,
      rawUrl: cleanUrl,
      isValid: true,
    };
  }

  // 5. Generic embed or URL
  return {
    type: 'iframe',
    embedUrl: cleanUrl,
    rawUrl: cleanUrl,
    isValid: cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://'),
  };
}

/**
 * Calculates current playing item in a playlist for continuous 24/7 broadcast
 */
export function getCurrentBroadcastItem(
  playlist: { id: string; title: string; url: string; durationMinutes: number }[],
  referenceEpochMs: number = 1714521600000 // Base reference anchor
) {
  if (!playlist || playlist.length === 0) return null;
  if (playlist.length === 1) {
    return { item: playlist[0], index: 0, progressPercent: 0 };
  }

  // Total cycle duration in minutes
  const totalDurationMinutes = playlist.reduce((acc, curr) => acc + (curr.durationMinutes || 30), 0);
  const totalDurationMs = totalDurationMinutes * 60 * 1000;

  const now = Date.now();
  const elapsedInCycle = (now - referenceEpochMs) % totalDurationMs;
  const cycleTimeMs = elapsedInCycle < 0 ? elapsedInCycle + totalDurationMs : elapsedInCycle;

  let accumulatedMs = 0;
  for (let i = 0; i < playlist.length; i++) {
    const item = playlist[i];
    const itemDurationMs = (item.durationMinutes || 30) * 60 * 1000;
    if (cycleTimeMs >= accumulatedMs && cycleTimeMs < accumulatedMs + itemDurationMs) {
      const itemElapsed = cycleTimeMs - accumulatedMs;
      const progressPercent = Math.min(100, Math.floor((itemElapsed / itemDurationMs) * 100));
      return { item, index: i, progressPercent };
    }
    accumulatedMs += itemDurationMs;
  }

  return { item: playlist[0], index: 0, progressPercent: 0 };
}
