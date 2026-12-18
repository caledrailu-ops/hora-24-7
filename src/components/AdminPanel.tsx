import React, { useState } from 'react';
import { Channel, ChannelMode, PlaylistItem } from '../types/tv';
import {
  ADMIN_PASSWORD_HASH,
  saveChannels,
  resetChannelsToDefault,
  exportChannelsJSON,
  importChannelsJSON,
} from '../utils/storage';
import { parseVideoUrl } from '../utils/urlParser';
import {
  Lock,
  Unlock,
  Plus,
  Trash2,
  Edit2,
  Save,
  X,
  ExternalLink,
  Copy,
  Check,
  RefreshCw,
  FileCode,
  Play,
  Layers,
  HelpCircle,
  Video,
} from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  channels: Channel[];
  onChannelsUpdated: (updated: Channel[]) => void;
  onSelectChannel: (channel: Channel) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  channels,
  onChannelsUpdated,
  onSelectChannel,
}) => {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  // Editing state
  const [editingChannel, setEditingChannel] = useState<Channel | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState<boolean>(false);

  // Form fields
  const [formNumber, setFormNumber] = useState<number>(1);
  const [formName, setFormName] = useState<string>('');
  const [formCategory, setFormCategory] = useState<string>('General');
  const [formDescription, setFormDescription] = useState<string>('');
  const [formMode, setFormMode] = useState<ChannelMode>('single');
  const [formSingleUrl, setFormSingleUrl] = useState<string>('');
  const [formPlaylist, setFormPlaylist] = useState<PlaylistItem[]>([]);

  // UI helpers
  const [notification, setNotification] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [showJsonModal, setShowJsonModal] = useState<boolean>(false);
  const [jsonText, setJsonText] = useState<string>('');
  const [jsonError, setJsonError] = useState<string>('');

  // Batch paste and recovery state
  const [showBatchModal, setShowBatchModal] = useState<boolean>(false);
  const [batchUrlsText, setBatchUrlsText] = useState<string>('');
  const [batchTarget, setBatchTarget] = useState<'create_channels' | 'create_playlist'>('create_channels');
  const [batchCategory, setBatchCategory] = useState<string>('Variedades');
  const [scannedKeys, setScannedKeys] = useState<{ source: string; key: string; content: string }[]>([]);

  const handleScanMemory = () => {
    const found: { source: string; key: string; content: string }[] = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k) {
          const val = localStorage.getItem(k) || '';
          if (val.includes('ok.ru') || val.includes('http') || val.includes('channel')) {
            found.push({ source: 'localStorage', key: k, content: val });
          }
        }
      }
      for (let i = 0; i < sessionStorage.length; i++) {
        const k = sessionStorage.key(i);
        if (k) {
          const val = sessionStorage.getItem(k) || '';
          if (val.includes('ok.ru') || val.includes('http') || val.includes('channel')) {
            found.push({ source: 'sessionStorage', key: k, content: val });
          }
        }
      }
    } catch (e) {
      console.warn('Scan error:', e);
    }
    setScannedKeys(found);
    if (found.length === 0) {
      alert('No se encontraron copias adicionales en la memoria caché del navegador.');
    }
  };

  const handleProcessBatchUrls = () => {
    const rawLines = batchUrlsText
      .split(/[\r\n,]+/)
      .map((l) => l.trim())
      .filter((l) => l.length > 5);

    if (rawLines.length === 0) {
      alert('No se detectaron URLs válidas en el texto.');
      return;
    }

    if (batchTarget === 'create_channels') {
      let startNumber = channels.length > 0 ? Math.max(...channels.map((c) => c.number)) + 1 : 1;
      const newChannels: Channel[] = rawLines.map((url, idx) => ({
        id: `ch-batch-${Date.now()}-${idx}`,
        number: startNumber + idx,
        name: `Canal ${startNumber + idx} - HORA 24/7`,
        category: batchCategory.trim() || 'Variedades',
        description: 'Transmisión continua 24/7',
        mode: 'single',
        singleUrl: url,
        playlist: [],
        badge: 'EN VIVO',
        isLive: true,
      }));

      const updated = [...channels, ...newChannels].sort((a, b) => a.number - b.number);
      saveChannels(updated);
      onChannelsUpdated(updated);
      setShowBatchModal(false);
      setBatchUrlsText('');
      setNotification(`¡Se agregaron ${newChannels.length} canales permanentemente!`);
      setTimeout(() => setNotification(''), 4000);
    } else {
      let nextNumber = channels.length > 0 ? Math.max(...channels.map((c) => c.number)) + 1 : 1;
      const playlistItems: PlaylistItem[] = rawLines.map((url, idx) => ({
        id: `pl-batch-${Date.now()}-${idx}`,
        title: `Emisión #${idx + 1} 24/7`,
        url,
        durationMinutes: 30,
      }));

      const newChannel: Channel = {
        id: `ch-pl-${Date.now()}`,
        number: nextNumber,
        name: `Canal ${nextNumber} - Programación Continua`,
        category: batchCategory.trim() || 'Programación',
        description: `Canal con ${rawLines.length} emisiones rotativas en bucle continuo`,
        mode: 'playlist',
        singleUrl: '',
        playlist: playlistItems,
        badge: 'PROGRAMA',
        isLive: true,
      };

      const updated = [...channels, newChannel].sort((a, b) => a.number - b.number);
      saveChannels(updated);
      onChannelsUpdated(updated);
      setShowBatchModal(false);
      setBatchUrlsText('');
      setNotification(`¡Canal de programación con ${rawLines.length} videos guardado permanentemente!`);
      setTimeout(() => setNotification(''), 4000);
    }
  };

  if (!isOpen) return null;

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === ADMIN_PASSWORD_HASH) {
      setIsAuthenticated(true);
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('Clave de administrador incorrecta. Ingrese la clave válida (789654).');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEditingChannel(null);
    setIsCreatingNew(false);
  };

  // Start creating new channel
  const handleStartCreate = () => {
    const nextNumber = channels.length > 0 ? Math.max(...channels.map((c) => c.number)) + 1 : 1;
    setFormNumber(nextNumber);
    setFormName(`Canal ${nextNumber}`);
    setFormCategory('General');
    setFormDescription('Transmisión continua 24/7');
    setFormMode('single');
    setFormSingleUrl('');
    setFormPlaylist([
      {
        id: `pl-${Date.now()}-1`,
        title: 'Bloque Principal 24/7',
        url: '',
        durationMinutes: 30,
      },
    ]);
    setIsCreatingNew(true);
    setEditingChannel(null);
  };

  // Start editing existing channel
  const handleStartEdit = (channel: Channel) => {
    setEditingChannel(channel);
    setIsCreatingNew(false);
    setFormNumber(channel.number);
    setFormName(channel.name);
    setFormCategory(channel.category || 'General');
    setFormDescription(channel.description || '');
    setFormMode(channel.mode || 'single');
    setFormSingleUrl(channel.singleUrl || '');
    setFormPlaylist(
      channel.playlist && channel.playlist.length > 0
        ? [...channel.playlist]
        : [
            {
              id: `pl-${Date.now()}-1`,
              title: 'Programa 1',
              url: channel.singleUrl || '',
              durationMinutes: 30,
            },
          ]
    );
  };

  // Save Channel (New or Edit)
  const handleSaveChannel = () => {
    if (!formName.trim()) {
      alert('Por favor coloque un nombre para el canal');
      return;
    }

    if (formMode === 'single' && !formSingleUrl.trim()) {
      alert('Por favor ingrese la URL del video (ejemplo: ok.ru)');
      return;
    }

    if (formMode === 'playlist' && formPlaylist.length === 0) {
      alert('Debe agregar al menos una URL a la lista de programación');
      return;
    }

    const channelPayload: Channel = {
      id: isCreatingNew ? `ch-${Date.now()}` : editingChannel!.id,
      number: Number(formNumber) || 1,
      name: formName.trim(),
      category: formCategory.trim() || 'General',
      description: formDescription.trim(),
      mode: formMode,
      singleUrl: formMode === 'single' ? formSingleUrl.trim() : '',
      playlist: formMode === 'playlist' ? formPlaylist : [],
      badge: formMode === 'single' ? 'EN VIVO' : 'PROGRAMA',
      isLive: true,
    };

    let updated: Channel[];
    if (isCreatingNew) {
      updated = [...channels, channelPayload].sort((a, b) => a.number - b.number);
    } else {
      updated = channels
        .map((c) => (c.id === channelPayload.id ? channelPayload : c))
        .sort((a, b) => a.number - b.number);
    }

    // Save permanently in localStorage
    saveChannels(updated);
    onChannelsUpdated(updated);
    setIsCreatingNew(false);
    setEditingChannel(null);
    setNotification('¡Canal guardado permanentemente en la página!');
    setTimeout(() => setNotification(''), 4000);
  };

  // Delete Channel
  const handleDeleteChannel = (channelId: string) => {
    if (channels.length <= 1) {
      alert('Debe haber al menos un canal disponible.');
      return;
    }
    if (window.confirm('¿Está seguro de que desea eliminar permanentemente este canal?')) {
      const updated = channels.filter((c) => c.id !== channelId);
      saveChannels(updated);
      onChannelsUpdated(updated);
      setNotification('Canal eliminado de la programación.');
      setTimeout(() => setNotification(''), 4000);
    }
  };

  // Add Item to Playlist
  const handleAddPlaylistItem = () => {
    const newItem: PlaylistItem = {
      id: `pl-${Date.now()}-${formPlaylist.length + 1}`,
      title: `Programa ${formPlaylist.length + 1}`,
      url: '',
      durationMinutes: 30,
    };
    setFormPlaylist([...formPlaylist, newItem]);
  };

  const handleUpdatePlaylistItem = (index: number, field: keyof PlaylistItem, value: any) => {
    const updated = [...formPlaylist];
    updated[index] = { ...updated[index], [field]: value };
    setFormPlaylist(updated);
  };

  const handleRemovePlaylistItem = (index: number) => {
    if (formPlaylist.length <= 1) {
      alert('La programación debe tener al menos un video.');
      return;
    }
    setFormPlaylist(formPlaylist.filter((_, i) => i !== index));
  };

  // Factory Reset
  const handleFactoryReset = () => {
    if (window.confirm('¿Restablecer los canales predeterminados de fábrica? Esto reemplazará los cambios actuales.')) {
      const reset = resetChannelsToDefault();
      onChannelsUpdated(reset);
      setNotification('Canales restablecidos con éxito.');
      setTimeout(() => setNotification(''), 4000);
    }
  };

  // JSON Export / Import
  const handleOpenJsonModal = () => {
    setJsonText(exportChannelsJSON(channels));
    setJsonError('');
    setShowJsonModal(true);
  };

  const handleImportJson = () => {
    const res = importChannelsJSON(jsonText);
    if (res.success && res.channels) {
      onChannelsUpdated(res.channels);
      setShowJsonModal(false);
      setNotification('¡Programación importada y guardada permanentemente!');
      setTimeout(() => setNotification(''), 4000);
    } else {
      setJsonError(res.error || 'Error al importar');
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(exportChannelsJSON(channels));
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        
        {/* Top Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold font-display text-white">Panel de Administración de Canales</h2>
                <span className="text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  HORA DE 24/7
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {isAuthenticated
                  ? 'Control de programación, URLs de ok.ru y persistencia permanente'
                  : 'Acceso restringido para el administrador'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                Cerrar Sesión
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div className="bg-emerald-950/90 border-b border-emerald-800 text-emerald-300 px-5 py-2.5 text-xs font-semibold flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{notification}</span>
            </div>
            <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-mono">
              GUARDADO PERMANENTE
            </span>
          </div>
        )}

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          
          {/* 1. AUTHENTICATION SCREEN */}
          {!isAuthenticated ? (
            <div className="max-w-md mx-auto py-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-2">
                Acceso al Panel de Control
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Ingrese la clave secreta de administración para gestionar los canales y URLs de transmisión.
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <input
                    type="password"
                    placeholder="Ingrese la clave (ej. 789654)"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    autoFocus
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-center text-lg tracking-widest text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-amber-400 transition-colors"
                  />
                  {authError && (
                    <p className="text-xs text-red-400 mt-2 font-medium">{authError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-98 flex items-center justify-center gap-2 text-sm"
                >
                  <Unlock className="w-4 h-4" />
                  <span>Entrar al Panel de Canales</span>
                </button>
              </form>

              <div className="mt-8 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-left text-xs text-slate-400 space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-slate-200">
                  <HelpCircle className="w-4 h-4 text-sky-400" />
                  <span>Persistencia Permanente</span>
                </div>
                <p>
                  Todos los canales y URLs que agregues se guardan de forma permanente sin borrarse.
                </p>
              </div>
            </div>
          ) : (
            /* 2. AUTHENTICATED ADMIN DASHBOARD */
            <div>
              {/* If editing or creating a channel */}
              {editingChannel || isCreatingNew ? (
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 space-y-5 animate-in fade-in">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                        {isCreatingNew ? <Plus className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
                      </div>
                      <h3 className="text-lg font-bold text-white font-display">
                        {isCreatingNew ? 'Agregar Nuevo Canal' : `Editar Canal: ${editingChannel?.name}`}
                      </h3>
                    </div>
                    <button
                      onClick={() => {
                        setEditingChannel(null);
                        setIsCreatingNew(false);
                      }}
                      className="text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-800"
                    >
                      Cancelar
                    </button>
                  </div>

                  {/* Basic Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Número de Canal
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="999"
                        value={formNumber}
                        onChange={(e) => setFormNumber(parseInt(e.target.value) || 1)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Nombre del Canal
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. HORA DE 24/7 Central"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Categoría
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. Variedades, Películas, Música, Deportes"
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Descripción o Resumen
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. Transmisión continua 24/7 sin pausas"
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  {/* Mode Selector */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <label className="block text-xs font-bold uppercase tracking-wider text-sky-400 mb-3">
                      Modalidad del Canal
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div
                        onClick={() => setFormMode('single')}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                          formMode === 'single'
                            ? 'bg-sky-500/10 border-sky-500 text-white'
                            : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="mt-0.5">
                          <input
                            type="radio"
                            name="channelMode"
                            checked={formMode === 'single'}
                            onChange={() => setFormMode('single')}
                            className="text-sky-500 focus:ring-0"
                          />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-white flex items-center gap-1.5">
                            <Play className="w-4 h-4 text-sky-400" />
                            <span>Colocar una sola URL</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">
                            Reproduce un video de <strong>ok.ru</strong> en bucle continuo 24/7.
                          </p>
                        </div>
                      </div>

                      <div
                        onClick={() => setFormMode('playlist')}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                          formMode === 'playlist'
                            ? 'bg-sky-500/10 border-sky-500 text-white'
                            : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="mt-0.5">
                          <input
                            type="radio"
                            name="channelMode"
                            checked={formMode === 'playlist'}
                            onChange={() => setFormMode('playlist')}
                            className="text-sky-500 focus:ring-0"
                          />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-white flex items-center gap-1.5">
                            <Layers className="w-4 h-4 text-amber-400" />
                            <span>Colocar más de una URL (Programación)</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">
                            Secuencia de varios videos programados para emitirse en bucle continuo.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mode 1: Single URL Input */}
                  {formMode === 'single' && (
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                            <Video className="w-4 h-4 text-sky-400" />
                            <span>URL del Video de OK.RU o Transmisión</span>
                          </label>
                          <span className="text-[11px] text-sky-400 font-medium">
                            Ejemplo: https://ok.ru/video/7391924193850
                          </span>
                        </div>
                        <input
                          type="text"
                          placeholder="Pega aquí la URL de ok.ru o código de inserción"
                          value={formSingleUrl}
                          onChange={(e) => setFormSingleUrl(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
                        />
                      </div>

                      {/* URL Preview helper */}
                      {formSingleUrl && (
                        <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 text-slate-300">
                            <span className="font-semibold text-slate-400">Tipo detectado:</span>
                            <span className="text-sky-400 uppercase font-bold">
                              {parseVideoUrl(formSingleUrl).type}
                            </span>
                          </div>
                          <a
                            href={formSingleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-white flex items-center gap-1"
                          >
                            <span>Probar enlace externo</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Mode 2: Multi-URL Playlist Input */}
                  {formMode === 'playlist' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                            <Layers className="w-4 h-4 text-amber-400" />
                            <span>Videos de la Programación ({formPlaylist.length})</span>
                          </h4>
                          <p className="text-xs text-slate-400">
                            Se reproducirán continuamente uno tras otro en bucle ininterrumpido.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleAddPlaylistItem}
                          className="px-3 py-1.5 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Agregar Video / URL</span>
                        </button>
                      </div>

                      <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                        {formPlaylist.map((item, idx) => (
                          <div
                            key={item.id}
                            className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-sky-400 font-mono">
                                #{idx + 1} en orden de emisión
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemovePlaylistItem(idx)}
                                className="text-slate-500 hover:text-red-400 p-1 rounded transition-colors"
                                title="Eliminar de la lista"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <div className="sm:col-span-2">
                                <input
                                  type="text"
                                  placeholder="Título del programa o episodio"
                                  value={item.title}
                                  onChange={(e) => handleUpdatePlaylistItem(idx, 'title', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500"
                                />
                              </div>
                              <div>
                                <input
                                  type="number"
                                  min="5"
                                  placeholder="Minutos aprox."
                                  value={item.durationMinutes || 30}
                                  onChange={(e) =>
                                    handleUpdatePlaylistItem(idx, 'durationMinutes', parseInt(e.target.value) || 30)
                                  }
                                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                                  title="Duración aproximada en minutos"
                                />
                              </div>
                            </div>

                            <input
                              type="text"
                              placeholder="URL del video en ok.ru (https://ok.ru/video/...)"
                              value={item.url}
                              onChange={(e) => handleUpdatePlaylistItem(idx, 'url', e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingChannel(null);
                        setIsCreatingNew(false);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveChannel}
                      className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-sky-500/20 active:scale-98 flex items-center gap-2 text-xs"
                    >
                      <Save className="w-4 h-4" />
                      <span>Guardar Permanentemente</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Channel List View */
                <div className="space-y-6">
                  {/* Top Bar: Add Channel & Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold font-display text-white">
                        Canales Activos ({channels.length})
                      </h3>
                      <p className="text-xs text-slate-400">
                        Guardados de forma permanente sin borrarse.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleStartCreate}
                        className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-sky-500/10 transition-all active:scale-95"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Agregar Canal</span>
                      </button>

                      <button
                        onClick={() => setShowBatchModal(true)}
                        className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95"
                        title="Pegar tus URLs para restaurarlas o agregarlas al instante"
                      >
                        <Layers className="w-4 h-4" />
                        <span>Restaurar / Pegar URLs</span>
                      </button>

                      <button
                        onClick={handleOpenJsonModal}
                        title="Exportar configuración o respaldar código"
                        className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                      >
                        <FileCode className="w-4 h-4" />
                      </button>

                      <button
                        onClick={handleFactoryReset}
                        title="Restablecer canales iniciales de fábrica"
                        className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-red-400 border border-slate-800 transition-colors"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Channel Table / Cards */}
                  <div className="space-y-3">
                    {channels.map((c) => {
                      const parsed = parseVideoUrl(c.mode === 'single' ? c.singleUrl : c.playlist?.[0]?.url || '');
                      return (
                        <div
                          key={c.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-900/60 border border-slate-800 rounded-2xl gap-4 hover:border-slate-700 transition-colors"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            {/* Big channel number */}
                            <div className="w-12 h-12 rounded-xl bg-slate-800 flex flex-col items-center justify-center shrink-0 font-mono-num font-black text-sky-400">
                              <span className="text-[9px] uppercase tracking-tighter text-slate-400">CH</span>
                              <span className="text-lg leading-none">{String(c.number).padStart(2, '0')}</span>
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <span className="text-xs font-semibold uppercase text-sky-400">
                                  {c.category}
                                </span>
                                <span className="text-slate-600 text-xs">·</span>
                                <span className="text-[11px] font-medium text-slate-400">
                                  {c.mode === 'single' ? 'Una sola URL' : `Programación (${c.playlist?.length || 0} URLs)`}
                                </span>
                                <span className="text-slate-600 text-xs">·</span>
                                <span className="text-[10px] font-mono uppercase bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                                  {parsed.type}
                                </span>
                              </div>
                              <h4 className="text-base font-bold text-white truncate">{c.name}</h4>
                              <p className="text-xs text-slate-400 truncate mt-0.5 font-mono text-[11px]">
                                {c.mode === 'single'
                                  ? c.singleUrl || 'Sin URL asignada'
                                  : `${c.playlist?.length || 0} videos en lista rotativa`}
                              </p>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                            <button
                              onClick={() => {
                                onSelectChannel(c);
                                onClose();
                              }}
                              className="px-3 py-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 text-xs font-semibold transition-colors flex items-center gap-1"
                            >
                              <Play className="w-3.5 h-3.5" />
                              <span>Sintonizar</span>
                            </button>

                            <button
                              onClick={() => handleStartEdit(c)}
                              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors"
                              title="Editar este canal"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => handleDeleteChannel(c.id)}
                              className="p-2 rounded-lg bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors"
                              title="Eliminar este canal"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Help Card */}
                  <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 text-xs text-slate-400 space-y-2">
                    <div className="flex items-center gap-2 text-slate-200 font-bold">
                      <HelpCircle className="w-4 h-4 text-sky-400" />
                      <span>Instrucciones para URLs de OK.RU</span>
                    </div>
                    <ul className="space-y-1 pl-4 list-disc text-slate-400">
                      <li>
                        Para videos de <strong>ok.ru</strong>, simplemente copia el enlace como <code className="text-sky-300">https://ok.ru/video/XXXXX</code> o el enlace embed. El sistema lo convertirá y optimizará automáticamente para reproducción en bucle continuo.
                      </li>
                      <li>
                        <strong>Sin Pausas</strong>: Los espectadores en modo televisión no tienen disponible botón de pausa; el video se reproduce completo e ininterrumpido.
                      </li>
                      <li>
                        <strong>Copia de Seguridad</strong>: Puedes hacer clic en el botón de código (<FileCode className="w-3 h-3 inline" />) para copiar el JSON con todos tus canales y tener un respaldo seguro en cualquier momento.
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Batch Paste & Memory Recovery Modal */}
        {showBatchModal && (
          <div className="fixed inset-0 z-60 bg-black/85 flex items-center justify-center p-4">
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 max-w-xl w-full space-y-4 shadow-2xl animate-in fade-in">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-sky-400" />
                  <h4 className="text-base font-bold text-white font-display">
                    Restaurar / Pegar Lista de URLs
                  </h4>
                </div>
                <button
                  onClick={() => setShowBatchModal(false)}
                  className="p-1 rounded text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-300">
                Pega aquí tus enlaces de <strong>ok.ru</strong> o videos (uno por línea o separados por comas). Se procesarán y guardarán permanentemente.
              </p>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-400">
                    URLs de los Videos:
                  </label>
                  <button
                    type="button"
                    onClick={handleScanMemory}
                    className="text-[11px] text-sky-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    🔍 Escanear memoria del navegador
                  </button>
                </div>
                <textarea
                  value={batchUrlsText}
                  onChange={(e) => setBatchUrlsText(e.target.value)}
                  placeholder={`https://ok.ru/video/...\nhttps://ok.ru/video/...`}
                  rows={6}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-sky-500"
                />
              </div>

              {scannedKeys.length > 0 && (
                <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-xs space-y-2 max-h-40 overflow-y-auto">
                  <div className="font-bold text-emerald-400">Datos encontrados en el navegador:</div>
                  {scannedKeys.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 p-2 bg-slate-950 rounded border border-slate-800">
                      <span className="font-mono text-[11px] text-slate-300 truncate max-w-xs">{item.key}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setBatchUrlsText((prev) => prev ? `${prev}\n${item.content}` : item.content);
                        }}
                        className="px-2 py-1 bg-sky-500/20 text-sky-300 rounded text-[10px] font-bold hover:bg-sky-500/30"
                      >
                        Usar
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    ¿Cómo agregarlas?
                  </label>
                  <select
                    value={batchTarget}
                    onChange={(e: any) => setBatchTarget(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="create_channels">Crear 1 Canal por cada URL</option>
                    <option value="create_playlist">Crear 1 Canal con todas en Programación</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Categoría:
                  </label>
                  <input
                    type="text"
                    value={batchCategory}
                    onChange={(e) => setBatchCategory(e.target.value)}
                    placeholder="Ej. Películas, Música, Series"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBatchModal(false)}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleProcessBatchUrls}
                  className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-sky-500/20 active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  <span>Guardar URLs Permanentemente</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* JSON Export / Import Modal */}
        {showJsonModal && (
          <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 max-w-xl w-full space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-sky-400" />
                  <span>Configuración Permanente de Canales (JSON)</span>
                </h4>
                <button
                  onClick={() => setShowJsonModal(false)}
                  className="p-1 rounded text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-400">
                Puedes copiar este código JSON para respaldar tus canales o pegar uno nuevo para importar programación.
              </p>

              <textarea
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                rows={10}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-sky-500"
              />

              {jsonError && <p className="text-xs text-red-400">{jsonError}</p>}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? '¡Copiado!' : 'Copiar JSON'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowJsonModal(false)}
                    className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                  >
                    Cerrar
                  </button>
                  <button
                    type="button"
                    onClick={handleImportJson}
                    className="px-4 py-1.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-lg text-xs"
                  >
                    Guardar e Importar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
