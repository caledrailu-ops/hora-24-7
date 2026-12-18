import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Channel, PlaylistItem } from '../types/tv';
import { parseVideoUrl, getCurrentBroadcastItem } from '../utils/urlParser';
import { Volume2, VolumeX, Radio, Sparkles } from 'lucide-react';

interface TVPlayerProps {
  channel: Channel;
  volume: number; // 0 to 100
  isMuted: boolean;
  onChannelInteraction?: () => void;
  onVolumeChange?: (newVol: number) => void;
  onToggleMute?: () => void;
  onEpisodeChange?: (title: string, index: number, total: number) => void;
}

export const TVPlayer: React.FC<TVPlayerProps> = ({
  channel,
  volume,
  isMuted,
  onChannelInteraction,
  onEpisodeChange,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsSoundActivation, setNeedsSoundActivation] = useState<boolean>(false);
  const [currentPlaylistIndex, setCurrentPlaylistIndex] = useState<number>(0);
  const [broadcastProgress, setBroadcastProgress] = useState<number>(0);
  const [currentShowTitle, setCurrentShowTitle] = useState<string>('');
  const [isPlayerLoading, setIsPlayerLoading] = useState<boolean>(true);

  // Determine which video to play based on channel mode
  const currentVideoItem = useMemo<{ url: string; title: string }>(() => {
    if (channel.mode === 'single') {
      return {
        url: channel.singleUrl || '',
        title: channel.name,
      };
    }

    if (channel.playlist && channel.playlist.length > 0) {
      // Calculate broadcast sync item for continuous 24/7 feel
      const broadcast = getCurrentBroadcastItem(channel.playlist);
      if (broadcast) {
        setBroadcastProgress(broadcast.progressPercent);
        setCurrentShowTitle(broadcast.item.title);
        return {
          url: broadcast.item.url,
          title: broadcast.item.title,
        };
      }
      const safeIndex = currentPlaylistIndex % channel.playlist.length;
      const item = channel.playlist[safeIndex] || channel.playlist[0];
      return {
        url: item.url,
        title: item.title,
      };
    }

    return {
      url: '',
      title: channel.name,
    };
  }, [channel, currentPlaylistIndex]);

  // Parse the video URL with special OK.RU handling
  const parsed = useMemo(() => {
    return parseVideoUrl(currentVideoItem.url);
  }, [currentVideoItem.url]);

  // Notify parent of active episode title and progress
  useEffect(() => {
    if (channel.mode === 'playlist' && channel.playlist && channel.playlist.length > 0) {
      const idx = currentPlaylistIndex % channel.playlist.length;
      onEpisodeChange?.(currentVideoItem.title, idx + 1, channel.playlist.length);
    } else {
      onEpisodeChange?.(channel.name, 1, 1);
    }
  }, [channel, currentVideoItem, currentPlaylistIndex, onEpisodeChange]);

  // Reset loading state on channel or URL change
  useEffect(() => {
    setIsPlayerLoading(true);
    const timer = setTimeout(() => {
      setIsPlayerLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [channel.id, currentVideoItem.url]);

  // Periodic playlist tick to advance 24/7 schedule
  useEffect(() => {
    if (channel.mode !== 'playlist' || !channel.playlist || channel.playlist.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      const broadcast = getCurrentBroadcastItem(channel.playlist);
      if (broadcast) {
        setBroadcastProgress(broadcast.progressPercent);
        setCurrentShowTitle(broadcast.item.title);
        if (broadcast.index !== currentPlaylistIndex) {
          setCurrentPlaylistIndex(broadcast.index);
        }
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [channel, currentPlaylistIndex]);

  // Direct video element volume and mute management
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume / 100;
      videoRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  // Attempt autoPlay for direct video
  useEffect(() => {
    if (parsed.type === 'direct_video' && videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          // Autoplay was prevented by browser policy (sound enabled)
          console.log('Autoplay restriction encountered:', err);
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().then(() => {
              setNeedsSoundActivation(true);
            }).catch(() => {});
          }
        });
      }
    }
  }, [parsed.embedUrl, parsed.type]);

  const handleActivateSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNeedsSoundActivation(false);
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.volume = volume / 100;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleVideoEnded = () => {
    if (channel.mode === 'playlist' && channel.playlist && channel.playlist.length > 1) {
      setCurrentPlaylistIndex((prev) => (prev + 1) % channel.playlist.length);
    } else if (videoRef.current) {
      // Loop single video
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <div
      className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden cursor-pointer select-none"
      onClick={onChannelInteraction}
    >
      {/* 1. Direct HTML5 Video Player */}
      {parsed.type === 'direct_video' && (
        <video
          ref={videoRef}
          key={parsed.embedUrl}
          src={parsed.embedUrl}
          autoPlay
          loop={channel.mode === 'single' || !channel.playlist || channel.playlist.length <= 1}
          playsInline
          muted={isMuted}
          onEnded={handleVideoEnded}
          className="w-full h-full object-contain pointer-events-none"
        />
      )}

      {/* 2. OK.RU Embed Player */}
      {parsed.type === 'okru' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <iframe
            key={parsed.embedUrl}
            src={parsed.embedUrl}
            title={channel.name}
            className="w-full h-full border-0 absolute inset-0"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
          />
          {/* TV Broadcast Shield: prevents viewer from pausing video while clicking screen */}
          <div
            className="absolute inset-0 z-10 bg-transparent"
            title="Transmisión Continua 24/7"
            onClick={onChannelInteraction}
          />
        </div>
      )}

      {/* 3. YouTube Embed Player */}
      {parsed.type === 'youtube' && (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <iframe
            key={parsed.embedUrl}
            src={parsed.embedUrl}
            title={channel.name}
            className="w-full h-full border-0 scale-105 pointer-events-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <div className="absolute inset-0 z-10 bg-transparent" onClick={onChannelInteraction} />
        </div>
      )}

      {/* 4. Vimeo Embed Player */}
      {parsed.type === 'vimeo' && (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <iframe
            key={parsed.embedUrl}
            src={parsed.embedUrl}
            title={channel.name}
            className="w-full h-full border-0 pointer-events-none"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
          <div className="absolute inset-0 z-10 bg-transparent" onClick={onChannelInteraction} />
        </div>
      )}

      {/* 5. Generic Iframe Stream */}
      {parsed.type === 'iframe' && parsed.isValid && (
        <div className="relative w-full h-full flex items-center justify-center">
          <iframe
            key={parsed.embedUrl}
            src={parsed.embedUrl}
            title={channel.name}
            className="w-full h-full border-0"
            allow="autoplay; fullscreen; encrypted-media"
            allowFullScreen
          />
          <div className="absolute inset-0 z-10 bg-transparent" onClick={onChannelInteraction} />
        </div>
      )}

      {/* 6. Empty / Invalid URL State */}
      {!parsed.isValid && (
        <div className="flex flex-col items-center justify-center text-center p-8 max-w-md text-slate-300">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 text-sky-400">
            <Radio className="w-8 h-8 animate-pulse" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2 font-display">Señal en Espera</h3>
          <p className="text-sm text-slate-400 mb-4">
            El canal no tiene una URL de video configurada o la dirección no es válida.
          </p>
          <div className="text-xs text-slate-500 bg-slate-900/80 px-3 py-2 rounded-lg border border-slate-800/80">
            El administrador puede configurar una URL de <span className="text-sky-300 font-semibold">ok.ru</span> o transmisión en el panel de canales.
          </div>
        </div>
      )}

      {/* TV Sound Activation Banner (For browser autoplay policy) */}
      {needsSoundActivation && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30">
          <button
            onClick={handleActivateSound}
            className="flex items-center gap-2.5 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold rounded-full shadow-lg transition-transform hover:scale-105"
          >
            <Volume2 className="w-4 h-4" />
            <span>Activar Sonido de Transmisión</span>
          </button>
        </div>
      )}

      {/* Subtle Broadcast Indicator watermark top-right */}
      <div className="absolute top-5 right-6 z-20 pointer-events-none flex items-center gap-2 text-xs font-semibold text-white/70 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="tracking-wider uppercase font-display">HORA 24/7 EN VIVO</span>
      </div>

      {/* Loading signal overlay */}
      {isPlayerLoading && (
        <div className="absolute inset-0 z-20 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center transition-opacity duration-500">
          <div className="flex items-center gap-3 text-sky-400 mb-2">
            <Radio className="w-6 h-6 animate-spin" />
            <span className="font-display font-semibold tracking-wider text-sm uppercase text-slate-200">
              Sintonizando Canal {String(channel.number).padStart(2, '0')}...
            </span>
          </div>
          <span className="text-xs text-slate-400 font-medium">{channel.name}</span>
        </div>
      )}
    </div>
  );
};
