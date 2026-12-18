import React from 'react';
import { Channel } from '../types/tv';
import {
  ChevronUp,
  ChevronDown,
  Volume2,
  VolumeX,
  Volume1,
  Maximize,
  Minimize,
  List,
  Lock,
  Tv,
} from 'lucide-react';

interface TVRemoteProps {
  currentChannel: Channel;
  channels: Channel[];
  volume: number;
  isMuted: boolean;
  isFullscreen: boolean;
  isVisible: boolean;
  onNextChannel: () => void;
  onPrevChannel: () => void;
  onVolumeUp: () => void;
  onVolumeDown: () => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onOpenGuide: () => void;
  onOpenAdmin: () => void;
}

export const TVRemote: React.FC<TVRemoteProps> = ({
  currentChannel,
  channels,
  volume,
  isMuted,
  isFullscreen,
  isVisible,
  onNextChannel,
  onPrevChannel,
  onVolumeUp,
  onVolumeDown,
  onToggleMute,
  onToggleFullscreen,
  onOpenGuide,
  onOpenAdmin,
}) => {
  return (
    <div
      className={`fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <div className="bg-slate-950/90 backdrop-blur-xl border border-slate-800/80 rounded-2xl px-3 py-2.5 sm:px-5 sm:py-3 shadow-2xl flex items-center gap-2 sm:gap-4 text-white">
        
        {/* Brand / Logo */}
        <div className="hidden md:flex items-center gap-2 pr-3 border-r border-slate-800/80">
          <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-black">
            <Tv className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xs tracking-wider text-slate-100">HORA DE 24/7</span>
            <span className="text-[10px] text-slate-400 font-medium">TV En Vivo</span>
          </div>
        </div>

        {/* 1. Channel Controls: Sencillos y Claros */}
        <div className="flex items-center gap-1 sm:gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            onClick={onPrevChannel}
            title="Canal Anterior (Flecha Abajo)"
            className="flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-slate-800/60 hover:bg-slate-700/70 text-slate-200 hover:text-white transition-all text-xs font-semibold active:scale-95"
          >
            <ChevronDown className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline">CH -</span>
          </button>

          <div
            onClick={onOpenGuide}
            title="Abrir lista de canales"
            className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-center cursor-pointer hover:bg-slate-800/50 rounded-lg transition-colors"
          >
            <div className="text-[10px] uppercase font-bold text-slate-400">Canal</div>
            <div className="font-mono-num font-black text-sm sm:text-base text-sky-400 leading-tight">
              {String(currentChannel.number).padStart(2, '0')}
            </div>
          </div>

          <button
            onClick={onNextChannel}
            title="Canal Siguiente (Flecha Arriba)"
            className="flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-slate-800/60 hover:bg-slate-700/70 text-slate-200 hover:text-white transition-all text-xs font-semibold active:scale-95"
          >
            <span className="hidden sm:inline">CH +</span>
            <ChevronUp className="w-4 h-4 text-sky-400" />
          </button>
        </div>

        {/* Separator */}
        <div className="h-6 w-px bg-slate-800 hidden xs:block" />

        {/* 2. Volume Controls: Subir y Bajar sencillos */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            onClick={onToggleMute}
            title={isMuted ? 'Activar sonido (M)' : 'Silenciar (M)'}
            className={`p-2 rounded-lg transition-all ${
              isMuted
                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4" />
            ) : volume < 50 ? (
              <Volume1 className="w-4 h-4 text-sky-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-sky-400" />
            )}
          </button>

          <button
            onClick={onVolumeDown}
            title="Bajar Volumen (Flecha Izquierda)"
            className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-slate-800/60 hover:bg-slate-700/70 text-slate-200 hover:text-white transition-all text-xs font-bold active:scale-95"
          >
            VOL -
          </button>

          <span className="font-mono-num text-xs font-bold px-1 text-slate-300 w-8 text-center hidden xs:inline-block">
            {isMuted ? '0' : volume}%
          </span>

          <button
            onClick={onVolumeUp}
            title="Subir Volumen (Flecha Derecha)"
            className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-slate-800/60 hover:bg-slate-700/70 text-slate-200 hover:text-white transition-all text-xs font-bold active:scale-95"
          >
            VOL +
          </button>
        </div>

        {/* Separator */}
        <div className="h-6 w-px bg-slate-800" />

        {/* 3. Extra Tools: Guía, Pantalla Completa & Panel Admin */}
        <div className="flex items-center gap-1.5">
          {/* Channel Guide */}
          <button
            onClick={onOpenGuide}
            title="Ver Guía de Canales"
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 transition-all flex items-center gap-1.5 text-xs font-medium"
          >
            <List className="w-4 h-4 text-sky-400" />
            <span className="hidden md:inline">Guía</span>
          </button>

          {/* Fullscreen Option (Required) */}
          <button
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Salir de pantalla completa (F / Esc)' : 'Pantalla Completa (F)'}
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            {isFullscreen ? (
              <>
                <Minimize className="w-4 h-4 text-amber-400" />
                <span className="hidden md:inline">Salir</span>
              </>
            ) : (
              <>
                <Maximize className="w-4 h-4 text-sky-400" />
                <span className="hidden md:inline">Pantalla Completa</span>
              </>
            )}
          </button>

          {/* Admin Panel (Password protected: 789654) */}
          <button
            onClick={onOpenAdmin}
            title="Panel de Canales (Solo Administrador)"
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 hover:text-amber-300 border border-amber-500/30 transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            <Lock className="w-4 h-4" />
            <span className="hidden lg:inline">Admin</span>
          </button>
        </div>

      </div>
    </div>
  );
};
