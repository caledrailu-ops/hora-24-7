/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Channel } from './types/tv';
import { loadChannels, saveChannels } from './utils/storage';
import { TVPlayer } from './components/TVPlayer';
import { TVRemote } from './components/TVRemote';
import { TVOSD } from './components/TVOSD';
import { ChannelGuide } from './components/ChannelGuide';
import { AdminPanel } from './components/AdminPanel';
import { Radio, Lock, HelpCircle } from 'lucide-react';

export default function App() {
  const [channels, setChannels] = useState<Channel[]>(() => loadChannels());
  const [currentChannelIndex, setCurrentChannelIndex] = useState<number>(0);
  const [episodeInfo, setEpisodeInfo] = useState<{ title: string; index: number; total: number }>({ title: '', index: 1, total: 1 });

  // Volume state
  const [volume, setVolume] = useState<number>(85);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Fullscreen state
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Auto-hide UI (for pure "solo mirar la pantalla" experience)
  const [isUiVisible, setIsUiVisible] = useState<boolean>(true);
  const [showVolumeOSD, setShowVolumeOSD] = useState<boolean>(false);
  const [showChannelOSD, setShowChannelOSD] = useState<boolean>(true);

  // Modals
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState<boolean>(false);

  const hideUiTimerRef = useRef<NodeJS.Timeout | null>(null);
  const volumeOsdTimerRef = useRef<NodeJS.Timeout | null>(null);
  const channelOsdTimerRef = useRef<NodeJS.Timeout | null>(null);
  const dialTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Direct channel number dialing (for Android TV remotes with numbers)
  const [dialingNumber, setDialingNumber] = useState<string>('');

  const currentChannel = channels[currentChannelIndex] || channels[0];

  // Trigger UI display and reset auto-hide timer
  const triggerUserActivity = useCallback(() => {
    setIsUiVisible(true);

    if (hideUiTimerRef.current) {
      clearTimeout(hideUiTimerRef.current);
    }

    // Auto-hide after 3.8 seconds of inactivity
    hideUiTimerRef.current = setTimeout(() => {
      // Do not hide UI if a modal is open
      if (!isGuideOpen && !isAdminOpen && !showShortcutsModal) {
        setIsUiVisible(false);
      }
    }, 3800);
  }, [isGuideOpen, isAdminOpen, showShortcutsModal]);

  // Flash channel OSD briefly
  const flashChannelOSD = useCallback(() => {
    setShowChannelOSD(true);
    triggerUserActivity();

    if (channelOsdTimerRef.current) {
      clearTimeout(channelOsdTimerRef.current);
    }
    channelOsdTimerRef.current = setTimeout(() => {
      setShowChannelOSD(false);
    }, 4000);
  }, [triggerUserActivity]);

  // Flash volume OSD briefly
  const flashVolumeOSD = useCallback(() => {
    setShowVolumeOSD(true);
    triggerUserActivity();

    if (volumeOsdTimerRef.current) {
      clearTimeout(volumeOsdTimerRef.current);
    }
    volumeOsdTimerRef.current = setTimeout(() => {
      setShowVolumeOSD(false);
    }, 2200);
  }, [triggerUserActivity]);

  // Channel changing
  const handleNextChannel = useCallback(() => {
    setCurrentChannelIndex((prev) => (prev + 1) % channels.length);
    flashChannelOSD();
  }, [channels.length, flashChannelOSD]);

  const handlePrevChannel = useCallback(() => {
    setCurrentChannelIndex((prev) => (prev - 1 + channels.length) % channels.length);
    flashChannelOSD();
  }, [channels.length, flashChannelOSD]);

  const handleSelectChannel = (channel: Channel) => {
    const idx = channels.findIndex((c) => c.id === channel.id);
    if (idx !== -1) {
      setCurrentChannelIndex(idx);
      flashChannelOSD();
    }
  };

  // Volume changing (Sencillos y claros)
  const handleVolumeUp = useCallback(() => {
    setIsMuted(false);
    setVolume((prev) => Math.min(100, prev + 5));
    flashVolumeOSD();
  }, [flashVolumeOSD]);

  const handleVolumeDown = useCallback(() => {
    setIsMuted(false);
    setVolume((prev) => Math.max(0, prev - 5));
    flashVolumeOSD();
  }, [flashVolumeOSD]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
    flashVolumeOSD();
  }, [flashVolumeOSD]);

  // Fullscreen toggle
  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
    triggerUserActivity();
  }, [triggerUserActivity]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Remote Control & Keyboard navigation (Full Android TV & Smart TV support)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing inside an input or textarea
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      // Check if user is typing digits on TV remote number pad (0-9 or Numpad0-9)
      const isNum = /^[0-9]$/.test(e.key) || /^Numpad[0-9]$/.test(e.key);
      if (isNum) {
        e.preventDefault();
        const digit = e.key.replace('Numpad', '');
        setDialingNumber((prev) => {
          const next = (prev + digit).slice(-3); // allow up to 3 digits (e.g. 1 to 43)
          if (dialTimerRef.current) clearTimeout(dialTimerRef.current);
          dialTimerRef.current = setTimeout(() => {
            const targetNum = parseInt(next, 10);
            const found = channels.find((c) => c.number === targetNum);
            if (found) {
              handleSelectChannel(found);
            }
            setDialingNumber('');
          }, 1400);
          return next;
        });
        flashChannelOSD();
        return;
      }

      // If user was dialing numbers and presses Enter/OK
      if ((e.key === 'Enter' || e.key === 'Select') && dialingNumber) {
        e.preventDefault();
        if (dialTimerRef.current) clearTimeout(dialTimerRef.current);
        const targetNum = parseInt(dialingNumber, 10);
        const found = channels.find((c) => c.number === targetNum);
        if (found) {
          handleSelectChannel(found);
        }
        setDialingNumber('');
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'ChannelUp':
        case 'PageUp':
        case 'MediaTrackNext':
          e.preventDefault();
          handleNextChannel();
          break;
        case 'ArrowDown':
        case 'ChannelDown':
        case 'PageDown':
        case 'MediaTrackPrevious':
          e.preventDefault();
          handlePrevChannel();
          break;
        case 'ArrowRight':
        case 'AudioVolumeUp':
        case 'VolumeUp':
          e.preventDefault();
          handleVolumeUp();
          break;
        case 'ArrowLeft':
        case 'AudioVolumeDown':
        case 'VolumeDown':
          e.preventDefault();
          handleVolumeDown();
          break;
        case 'm':
        case 'M':
        case 'AudioVolumeMute':
        case 'VolumeMute':
          e.preventDefault();
          handleToggleMute();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          handleToggleFullscreen();
          break;
        case 'g':
        case 'G':
        case 'Guide':
        case 'EPG':
        case 'ContextMenu':
        case 'Menu':
        case 'Info':
        case 'Settings':
          e.preventDefault();
          setIsGuideOpen((prev) => !prev);
          break;
        case 'Enter':
        case 'Select':
        case ' ': // TV OK button
          e.preventDefault();
          if (!isGuideOpen && !isAdminOpen && !showShortcutsModal) {
            if (!isUiVisible) {
              triggerUserActivity();
              flashChannelOSD();
            } else {
              setIsGuideOpen(true);
            }
          }
          break;
        case 'Escape':
        case 'Back':
        case 'BrowserBack':
        case 'GoBack':
          if (isGuideOpen || isAdminOpen || showShortcutsModal) {
            e.preventDefault();
            setIsGuideOpen(false);
            setIsAdminOpen(false);
            setShowShortcutsModal(false);
          } else {
            setIsUiVisible(false);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    channels,
    dialingNumber,
    isUiVisible,
    isGuideOpen,
    isAdminOpen,
    showShortcutsModal,
    handleNextChannel,
    handlePrevChannel,
    handleVolumeUp,
    handleVolumeDown,
    handleToggleMute,
    handleToggleFullscreen,
    handleSelectChannel,
    flashChannelOSD,
    triggerUserActivity,
  ]);

  // Initial trigger
  useEffect(() => {
    flashChannelOSD();
  }, [flashChannelOSD]);

  // Activity listeners: mouse move, touch, remote key presses
  useEffect(() => {
    const onActivity = () => triggerUserActivity();
    window.addEventListener('mousemove', onActivity);
    window.addEventListener('touchstart', onActivity);
    window.addEventListener('keydown', onActivity);
    window.addEventListener('pointerdown', onActivity);
    return () => {
      window.removeEventListener('mousemove', onActivity);
      window.removeEventListener('touchstart', onActivity);
      window.removeEventListener('keydown', onActivity);
      window.removeEventListener('pointerdown', onActivity);
      if (hideUiTimerRef.current) clearTimeout(hideUiTimerRef.current);
      if (volumeOsdTimerRef.current) clearTimeout(volumeOsdTimerRef.current);
      if (channelOsdTimerRef.current) clearTimeout(channelOsdTimerRef.current);
      if (dialTimerRef.current) clearTimeout(dialTimerRef.current);
    };
  }, [triggerUserActivity]);

  return (
    <div
      className={`relative w-screen h-screen bg-black overflow-hidden flex flex-col select-none ${
        !isUiVisible ? 'cursor-none' : 'cursor-default'
      }`}
      onClick={triggerUserActivity}
    >
      {/* 1. Main TV Player (Full screen view: "cuando se publique la persona solo debe mirar la pantalla") */}
      <div className="absolute inset-0 z-0">
        <TVPlayer
          channel={currentChannel}
          volume={volume}
          isMuted={isMuted}
          onChannelInteraction={triggerUserActivity}
          onVolumeChange={(v) => {
            setVolume(v);
            flashVolumeOSD();
          }}
          onToggleMute={handleToggleMute}
          onEpisodeChange={(title, index, total) => {
            setEpisodeInfo({ title, index, total });
          }}
        />
      </div>

      {/* 2. Top Navigation Bar (Discreet, auto-fading) */}
      <header
        className={`fixed top-0 inset-x-0 z-30 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent transition-opacity duration-300 pointer-events-none ${
          isUiVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Left: Brand name */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-sky-500/20">
              <Radio className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-display font-black text-lg tracking-wider text-white leading-none">
                HORA DE 24/7
              </h1>
              <p className="text-[10px] text-sky-400 font-semibold uppercase tracking-widest mt-0.5">
                Televisión Online Continua
              </p>
            </div>
          </div>
        </div>

        {/* Right: Quick actions */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setShowShortcutsModal(true)}
            className="p-2 rounded-xl bg-black/40 hover:bg-black/60 text-slate-300 hover:text-white border border-white/10 backdrop-blur-md transition-colors text-xs flex items-center gap-1.5"
            title="Teclas de acceso rápido"
          >
            <HelpCircle className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline">Teclas</span>
          </button>

          <button
            onClick={() => setIsAdminOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 backdrop-blur-md transition-all text-xs font-semibold flex items-center gap-1.5"
            title="Panel de Canales (Clave: 789654)"
          >
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>Panel Admin</span>
          </button>
        </div>
      </header>

      {/* 3. On-Screen Display (OSD): Channel, live status, volume meter */}
      <TVOSD
        channel={currentChannel}
        volume={volume}
        isMuted={isMuted}
        showVolumeOSD={showVolumeOSD}
        showChannelOSD={showChannelOSD && isUiVisible}
        currentEpisodeTitle={episodeInfo.title}
        episodeIndex={episodeInfo.index}
      />

      {/* 4. Sleek TV Remote Control Bar */}
      <TVRemote
        currentChannel={currentChannel}
        channels={channels}
        volume={volume}
        isMuted={isMuted}
        isFullscreen={isFullscreen}
        isVisible={isUiVisible}
        onNextChannel={handleNextChannel}
        onPrevChannel={handlePrevChannel}
        onVolumeUp={handleVolumeUp}
        onVolumeDown={handleVolumeDown}
        onToggleMute={handleToggleMute}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* 5. Channel Guide Overlay */}
      <ChannelGuide
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        channels={channels}
        currentChannel={currentChannel}
        onSelectChannel={handleSelectChannel}
      />

      {/* 6. Admin Panel Modal (Protected by password: 789654) */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        channels={channels}
        onChannelsUpdated={(updated) => {
          setChannels(updated);
          saveChannels(updated);
          if (currentChannelIndex >= updated.length) {
            setCurrentChannelIndex(0);
          }
        }}
        onSelectChannel={handleSelectChannel}
      />

      {/* 6.5 Direct Channel Number Dialing OSD (Android TV & Remotes) */}
      {dialingNumber && (
        <div className="fixed top-8 right-8 z-50 pointer-events-none animate-in fade-in zoom-in-95 duration-150">
          <div className="bg-slate-950/95 border-2 border-sky-400 rounded-2xl px-6 py-4 shadow-2xl flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-sky-400 font-bold">CANAL</span>
            <span className="text-4xl font-mono-num font-black text-white leading-none tracking-tight">
              {dialingNumber}
            </span>
            <span className="w-2 h-6 bg-sky-400 animate-pulse inline-block rounded-xs" />
          </div>
        </div>
      )}

      {/* 7. Keyboard & TV Remote Shortcuts Modal */}
      {showShortcutsModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-sky-400" />
                <span>Control Remoto (Android TV) & Teclado</span>
              </h3>
              <button
                onClick={() => setShowShortcutsModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Cambiar de Canal:</span>
                <span className="font-mono bg-slate-900 px-2 py-1 rounded text-sky-400 font-bold">
                  ↑ / ↓ o botones CH+ / CH-
                </span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Subir / Bajar Volumen:</span>
                <span className="font-mono bg-slate-900 px-2 py-1 rounded text-sky-400 font-bold">
                  ← / → o botones VOL+ / VOL-
                </span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Sintonización Numérica:</span>
                <span className="font-mono bg-slate-900 px-2 py-1 rounded text-amber-400 font-bold">
                  Teclas numéricas 0 - 9
                </span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Botón OK / Seleccionar:</span>
                <span className="font-mono bg-slate-900 px-2 py-1 rounded text-sky-400 font-bold">
                  Abrir Guía / Sintonizar
                </span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Botón Regresar / Back:</span>
                <span className="font-mono bg-slate-900 px-2 py-1 rounded text-sky-400 font-bold">
                  Atrás / Cerrar menús
                </span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Silenciar / Sonido:</span>
                <span className="font-mono bg-slate-900 px-2 py-1 rounded text-sky-400 font-bold">
                  Mute / Tecla M
                </span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Pantalla Completa:</span>
                <span className="font-mono bg-slate-900 px-2 py-1 rounded text-sky-400 font-bold">
                  Tecla F o Botón Pantalla
                </span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Panel Admin (Clave: 789654):</span>
                <span className="font-mono bg-amber-500/10 text-amber-400 px-2 py-1 rounded font-bold">
                  Botón Admin
                </span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-slate-400">Transmisión Continua:</span>
                <span className="text-slate-300 font-semibold">
                  Modo 24/7 sin pausas ni interrupciones
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowShortcutsModal(false)}
              className="mt-6 w-full py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl text-xs transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
