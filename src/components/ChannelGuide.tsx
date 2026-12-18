import React, { useState, useEffect, useRef } from 'react';
import { Channel } from '../types/tv';
import { X, Search, Radio, Tv, Layers, Play } from 'lucide-react';

interface ChannelGuideProps {
  isOpen: boolean;
  onClose: () => void;
  channels: Channel[];
  currentChannel: Channel;
  onSelectChannel: (channel: Channel) => void;
}

export const ChannelGuide: React.FC<ChannelGuideProps> = ({
  isOpen,
  onClose,
  channels,
  currentChannel,
  onSelectChannel,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const categories = ['todos', ...Array.from(new Set(channels.map((c) => c.category || 'General')))];

  const filteredChannels = channels.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      String(c.number).includes(searchQuery);
    const matchesCat =
      selectedCategory === 'todos' || (c.category || 'General').toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCat;
  });

  // Keep focused index aligned with the current playing channel when opened
  useEffect(() => {
    if (isOpen) {
      const idx = filteredChannels.findIndex((c) => c.id === currentChannel.id);
      setFocusedIndex(idx >= 0 ? idx : 0);
    }
  }, [isOpen, currentChannel.id]);

  // Android TV Remote Control / D-Pad navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleGuideKeyDown = (e: KeyboardEvent) => {
      // If typing in search box, allow Escape or Down to leave search box
      if (document.activeElement?.tagName === 'INPUT') {
        if (e.key === 'Escape' || e.key === 'ArrowDown') {
          (document.activeElement as HTMLElement)?.blur();
          e.preventDefault();
        }
        return;
      }

      switch (e.key) {
        case 'ArrowDown':
        case 'ChannelDown':
        case 'PageDown':
          e.preventDefault();
          setFocusedIndex((prev) => Math.min(filteredChannels.length - 1, prev + 1));
          break;
        case 'ArrowUp':
        case 'ChannelUp':
        case 'PageUp':
          e.preventDefault();
          setFocusedIndex((prev) => Math.max(0, prev - 1));
          break;
        case 'Enter':
        case 'Select':
        case ' ':
          e.preventDefault();
          if (filteredChannels[focusedIndex]) {
            onSelectChannel(filteredChannels[focusedIndex]);
            onClose();
          }
          break;
        case 'Escape':
        case 'Back':
        case 'BrowserBack':
        case 'GoBack':
          e.preventDefault();
          onClose();
          break;
      }
    };

    window.addEventListener('keydown', handleGuideKeyDown);
    return () => window.removeEventListener('keydown', handleGuideKeyDown);
  }, [isOpen, filteredChannels, focusedIndex, onSelectChannel, onClose]);

  // Scroll focused element into view smoothly for TV navigation
  useEffect(() => {
    if (!isOpen) return;
    const itemEl = document.getElementById(`guide-channel-${focusedIndex}`);
    if (itemEl) {
      itemEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [focusedIndex, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
              <Tv className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display text-white">Guía de Canales 24/7</h2>
              <p className="text-xs text-slate-400">Sintoniza al instante la programación en vivo</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter bar */}
        <div className="p-4 border-b border-slate-800/80 bg-slate-900/40 flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar canal o número..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full no-scrollbar pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors capitalize ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Channels List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {filteredChannels.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No se encontraron canales con ese criterio.
            </div>
          ) : (
            filteredChannels.map((c, index) => {
              const isCurrent = c.id === currentChannel.id;
              const isFocused = index === focusedIndex;
              return (
                <div
                  key={c.id}
                  id={`guide-channel-${index}`}
                  tabIndex={0}
                  role="button"
                  onMouseEnter={() => setFocusedIndex(index)}
                  onClick={() => {
                    onSelectChannel(c);
                    onClose();
                  }}
                  className={`group flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer ${
                    isFocused
                      ? 'ring-2 ring-sky-400 bg-sky-950/70 border-sky-400 shadow-xl shadow-sky-500/20 scale-[1.01]'
                      : isCurrent
                      ? 'bg-sky-950/40 border-sky-500/60 shadow-lg shadow-sky-500/5'
                      : 'bg-slate-900/40 hover:bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    {/* Channel Number */}
                    <div
                      className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 font-mono-num font-black transition-transform group-hover:scale-105 ${
                        isCurrent || isFocused
                          ? 'bg-sky-500 text-slate-950'
                          : 'bg-slate-800 text-slate-200'
                      }`}
                    >
                      <span className="text-[9px] uppercase tracking-tighter">CH</span>
                      <span className="text-lg leading-none">{String(c.number).padStart(2, '0')}</span>
                    </div>

                    {/* Details */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-semibold uppercase text-sky-400">
                          {c.category || 'General'}
                        </span>
                        <span className="text-slate-600 text-xs">·</span>
                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          {c.mode === 'single' ? (
                            <>
                              <Play className="w-3 h-3 text-emerald-400" />
                              <span>Transmisión Continua</span>
                            </>
                          ) : (
                            <>
                              <Layers className="w-3 h-3 text-amber-400" />
                              <span>Programación ({c.playlist?.length || 0} títulos)</span>
                            </>
                          )}
                        </span>
                      </div>
                      <h3 className={`text-base font-bold transition-colors truncate ${
                        isFocused ? 'text-sky-200' : 'text-white group-hover:text-sky-300'
                      }`}>
                        {c.name}
                      </h3>
                      <p className="text-xs text-slate-400 truncate mt-0.5">
                        {c.description || 'Transmisión 24/7'}
                      </p>
                    </div>
                  </div>

                  {/* Tuning status */}
                  <div className="shrink-0 pl-3">
                    {isCurrent ? (
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-bold border border-red-500/30">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        Sintonizado
                      </span>
                    ) : (
                      <span className={`text-xs font-semibold px-3 py-1 rounded-lg transition-colors ${
                        isFocused
                          ? 'bg-sky-500 text-slate-950 font-bold'
                          : 'text-slate-400 group-hover:text-sky-400 group-hover:bg-sky-500/10'
                      }`}>
                        Sintonizar →
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info (Optimized for Android TV remote controls) */}
        <div className="p-3.5 bg-slate-900/90 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span className="font-medium text-slate-300">{channels.length} canales en HORA DE 24/7</span>
          <div className="flex items-center gap-2 text-[11px] text-sky-400 bg-sky-950/60 px-3 py-1 rounded-lg border border-sky-800/40">
            <span>📺 Control TV: Flechas ↑ ↓ para moverte</span>
            <span>·</span>
            <span>OK para sintonizar</span>
            <span>·</span>
            <span>Back para volver</span>
          </div>
        </div>

      </div>
    </div>
  );
};
