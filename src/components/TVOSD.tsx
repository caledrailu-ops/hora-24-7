import React, { useEffect, useState } from 'react';
import { Channel } from '../types/tv';
import { Volume2, VolumeX, Radio, Tv } from 'lucide-react';

interface TVOSDProps {
  channel: Channel;
  volume: number;
  isMuted: boolean;
  showVolumeOSD: boolean;
  showChannelOSD: boolean;
  currentEpisodeTitle?: string;
  episodeIndex?: number;
}

export const TVOSD: React.FC<TVOSDProps> = ({
  channel,
  volume,
  isMuted,
  showVolumeOSD,
  showChannelOSD,
  currentEpisodeTitle,
  episodeIndex,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* 1. Channel Banner OSD (Bottom-Left) */}
      <div
        className={`fixed bottom-24 left-6 sm:bottom-28 sm:left-10 z-40 transition-all duration-500 pointer-events-none ${
          showChannelOSD
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="bg-slate-950/85 backdrop-blur-md border border-slate-800/80 rounded-2xl p-4 sm:p-5 shadow-2xl max-w-md text-white flex items-start gap-4">
          {/* Big Channel Number */}
          <div className="flex flex-col items-center justify-center bg-gradient-to-br from-sky-500 to-blue-700 text-slate-950 font-black rounded-xl px-4 py-2 shrink-0 shadow-lg">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-950/80">CANAL</span>
            <span className="text-3xl font-mono-num leading-tight">{String(channel.number).padStart(2, '0')}</span>
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                {channel.category || 'General'}
              </span>
              <span className="text-slate-600 text-xs">·</span>
              <span className="text-xs font-bold text-red-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                24/7 EN VIVO
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold font-display tracking-tight text-white truncate">
              {channel.name}
            </h2>

            <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
              {channel.description || 'Transmisión continua sin interrupciones'}
            </p>

            {channel.mode === 'playlist' && channel.playlist && channel.playlist.length > 0 && (
              <div className="mt-2 text-[11px] text-slate-400 flex items-center gap-1.5 pt-1.5 border-t border-slate-800/80">
                <Tv className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="text-slate-400 font-semibold">Emitiendo:</span>
                <span className="text-sky-300 font-bold truncate">
                  {currentEpisodeTitle || channel.playlist[0]?.title}
                </span>
                {episodeIndex && (
                  <span className="text-[10px] text-sky-400/90 font-mono ml-auto shrink-0 bg-sky-950/70 px-1.5 py-0.5 rounded border border-sky-800/50">
                    Cap. {episodeIndex}/{channel.playlist.length}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Top-Right Clock & Live Info */}
      <div
        className={`fixed top-5 left-6 z-40 transition-all duration-500 pointer-events-none ${
          showChannelOSD ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
        }`}
      >
        <div className="flex items-center gap-3 bg-slate-950/80 backdrop-blur-md border border-slate-800/80 px-4 py-2 rounded-xl text-white shadow-xl">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-sky-400" />
            <span className="font-display font-extrabold tracking-wide text-sm bg-gradient-to-r from-sky-400 to-indigo-300 bg-clip-text text-transparent">
              HORA DE 24/7
            </span>
          </div>
          <span className="text-slate-700 text-xs">|</span>
          <span className="font-mono-num text-xs text-slate-300 tracking-wider">
            {currentTime}
          </span>
        </div>
      </div>

      {/* 3. Volume Level OSD (Top-Center or Center-Right) */}
      <div
        className={`fixed top-8 right-6 z-50 transition-all duration-300 pointer-events-none ${
          showVolumeOSD
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-95'
        }`}
      >
        <div className="bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-2xl px-5 py-3 shadow-2xl flex items-center gap-4 text-white">
          <div className="p-2 rounded-xl bg-slate-900 text-sky-400">
            {isMuted || volume === 0 ? (
              <VolumeX className="w-5 h-5 text-red-400" />
            ) : (
              <Volume2 className="w-5 h-5 text-sky-400" />
            )}
          </div>
          <div className="flex flex-col gap-1 w-36">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-400 font-display">VOLUMEN</span>
              <span className="font-mono-num text-white">{isMuted ? 'MUTE' : `${volume}%`}</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-150 rounded-full ${
                  isMuted ? 'bg-red-500 w-0' : 'bg-gradient-to-r from-sky-500 to-blue-500'
                }`}
                style={{ width: isMuted ? '0%' : `${volume}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
