import { useState } from 'react';
import { previewUrl } from '../../lib/api';
import type { ShortPreviewModalProps } from '../../types';
import { useSubtitleSettings } from '../../hooks/useSubtitlesSettings';
import { X, Captions, ChevronLeft, ChevronRight, Download, Check, Palette, Type, Layout, Square, Sliders, Clock3 } from 'lucide-react';
import { SUBTITLE_FONTS, SUBTITLE_COLORS } from '../../utils/subtitlePresets';

const COLORS_PER_PAGE = 6;

// ============================================================
// FORMATO → aspect ratio do preview + layout (lado a lado vs empilhado)
// ============================================================
function layoutForFormat(format?: string | null) {
  switch (format) {
    case '1:1':
      return {
        aspect: 'aspect-square',
        stacked: false,
        previewWidth: 'lg:w-80',
      };
    case '16:9':
      return {
        aspect: 'aspect-[16/9]',
        stacked: true,
        previewWidth: 'w-full',
      };
    case '9:16':
    default:
      return {
        aspect: 'aspect-[9/16]',
        stacked: false,
        previewWidth: 'lg:w-72',
      };
  }
}

export default function ShortPreviewModal({
  short,
  onClose,
  job_id,
  output_format,
}: ShortPreviewModalProps) {
  const { settings, update } = useSubtitleSettings();

  const [colorPage, setColorPage] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  if (!short || !job_id) return null;

  const previewUrlPath = previewUrl(job_id, short.index);
  const duration = Math.floor((short.end ?? 0) - (short.start ?? 0));

  const { aspect: previewAspect, stacked, previewWidth } = layoutForFormat(output_format);

  const totalColorPages = Math.ceil(SUBTITLE_COLORS.length / COLORS_PER_PAGE);
  const visibleColors = SUBTITLE_COLORS.slice(
    colorPage * COLORS_PER_PAGE,
    (colorPage + 1) * COLORS_PER_PAGE
  );

  function handleConfirm() {
    setConfirmed(true);
  }

  const API_BASE = import.meta.env.VITE_API_URL;

  async function handleDownload() {
    try {
      const token = localStorage.getItem('gs_token');

      const subtitle_config = settings.enabled
        ? {
            font_size: settings.fontSize,
            font_color: settings.fontColor,
            stroke_color: settings.strokeColor,
            stroke_width: settings.strokeWidth,
            position: settings.position,
            style: settings.style,
            background: settings.background,
            background_color: settings.backgroundColor,
            font_family: settings.fontFamily,
            margin_bottom: settings.marginBottom,
          }
        : null;

      const response = await fetch(`${API_BASE}/jobs/${job_id}/export`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          job_id,
          short_index: short.index,
          with_subtitles: settings.enabled,
          subtitle_config,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.detail || 'Não foi possível gerar o vídeo.');
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;

      const disposition = response.headers.get('Content-Disposition');
      let filename = `short_${short.index + 1}.mp4`;
      const match = disposition?.match(/filename="([^"]+)"/);
      if (match?.[1]) filename = match[1];

      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Erro ao baixar vídeo:', error);
      alert(error instanceof Error ? error.message : 'Erro ao gerar o vídeo.');
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md px-4 py-6 animate-in fade-in duration-300">
      <div className="relative w-full max-w-5xl max-h-[88vh] overflow-y-auto bg-[#0B0E14] border border-white/[0.07] rounded-3xl shadow-2xl shadow-black/50">

        {/* FECHAR */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 z-20 w-9 h-9 rounded-xl flex items-center justify-center text-ice-dim border border-white/[0.06] bg-[#0B0E14]/80 backdrop-blur-sm hover:border-white/15 hover:text-white hover:bg-white/5 transition-all duration-200"
          aria-label="Fechar"
        >
          <X size={18} />
        </button>

        <div className={`flex flex-col ${stacked ? '' : 'lg:flex-row'} gap-8 p-7 lg:p-8`}>

          {/* ===================================================== */}
          {/* PREVIEW — sticky ao lado (9:16 / 1:1) ou no topo (16:9) */}
          {/* ===================================================== */}

          <div
            className={`
              ${stacked
                ? 'w-full'
                : `${previewWidth} shrink-0 lg:sticky lg:top-8 lg:self-start`
              } space-y-3
            `}
          >
            <div
              className={`
                relative ${previewAspect} bg-black rounded-2xl overflow-hidden
                shadow-2xl shadow-black/60 border border-white/[0.08]
                ${stacked ? 'max-w-2xl mx-auto' : ''}
              `}
            >
              <video
                key={previewUrlPath}
                src={previewUrlPath}
                className="w-full h-full object-cover"
                controls
                autoPlay
                playsInline
              />

              <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm border border-white/10">
                <span className="text-[11px] font-mono font-bold text-white/85 tracking-wide">
                  #{short.index + 1}
                </span>
              </div>

              <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm border border-white/10 text-white/85 font-mono text-[11px]">
                <Clock3 size={11} />
                {duration}s
              </div>
            </div>

            {short.text && (
              <p className={`text-ice-dim/70 text-xs leading-relaxed line-clamp-3 px-0.5 ${stacked ? 'max-w-2xl mx-auto' : ''}`}>
                {short.text}
              </p>
            )}
          </div>

          {/* ===================================================== */}
          {/* CONFIGURAÇÕES */}
          {/* ===================================================== */}

          <div className="flex-1 min-w-0">

            {/* HEADER */}
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-ice/10 flex items-center justify-center border border-ice/15">
                  <Captions size={17} className="text-ice" />
                </div>
                <div>
                  <h3 className="text-white font-grotesk font-bold text-base">
                    Personalizar legendas
                  </h3>
                  <p className="text-ice-dim/70 text-xs mt-0.5">
                    Ajuste a aparência das legendas deste short
                  </p>
                </div>
              </div>

              <label className="relative w-11 h-6 cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={settings.enabled}
                  onChange={(e) => {
                    update({ enabled: e.target.checked });
                    setConfirmed(false);
                  }}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-white/10 rounded-full peer-checked:bg-ice transition-all duration-300" />
                <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all duration-300 peer-checked:translate-x-5" />
              </label>
            </div>

            <fieldset
              disabled={!settings.enabled}
              className="space-y-7 divide-y divide-white/[0.05] disabled:opacity-40 transition-opacity duration-300 [&>*:not(:first-child)]:pt-7"
            >

              {/* ================================================= */}
              {/* TIPOGRAFIA */}
              {/* ================================================= */}

              <div>
                <div className="flex items-center gap-2 mb-3.5">
                  <Type size={15} className="text-ice-dim" />
                  <label className="text-white/80 text-sm font-medium">Tipografia</label>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {SUBTITLE_FONTS.map((font) => {
                    const selected = settings.fontFamily === font.family;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => {
                          update({ fontFamily: font.family });
                          setConfirmed(false);
                        }}
                        className={`
                          relative min-h-[74px] rounded-xl border px-3.5 py-2.5
                          text-left transition-all duration-200
                          ${selected
                            ? 'border-ice bg-ice/[0.08]'
                            : 'border-white/[0.06] hover:border-white/15 bg-white/[0.02] hover:bg-white/[0.04]'
                          }
                        `}
                      >
                        <span className="block text-[11px] text-ice-dim/70 mb-1.5 font-medium">
                          {font.name}
                        </span>
                        <span
                          className="block text-lg leading-tight truncate text-white/90"
                          style={{ fontFamily: font.family }}
                        >
                          {font.preview}
                        </span>
                        {selected && (
                          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-ice" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ================================================= */}
              {/* CORES */}
              {/* ================================================= */}

              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="flex items-center gap-2">
                    <Palette size={15} className="text-ice-dim" />
                    <label className="text-white/80 text-sm font-medium">Cor da legenda</label>
                  </div>

                  {totalColorPages > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={colorPage === 0}
                        onClick={() => setColorPage((p) => Math.max(0, p - 1))}
                        className="w-7 h-7 rounded-lg border border-white/[0.06] flex items-center justify-center text-ice-dim hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <span className="text-[11px] text-ice-dim/70 min-w-[30px] text-center font-mono">
                        {colorPage + 1}/{totalColorPages}
                      </span>
                      <button
                        type="button"
                        disabled={colorPage >= totalColorPages - 1}
                        onClick={() => setColorPage((p) => Math.min(totalColorPages - 1, p + 1))}
                        className="w-7 h-7 rounded-lg border border-white/[0.06] flex items-center justify-center text-ice-dim hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {visibleColors.map((color) => {
                    const selected = settings.fontColor.toLowerCase() === color.value.toLowerCase();
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => {
                          update({ fontColor: color.value });
                          setConfirmed(false);
                        }}
                        className={`
                          relative rounded-xl border px-3.5 py-3
                          text-left transition-all duration-200
                          ${selected
                            ? 'border-ice bg-ice/[0.08]'
                            : 'border-white/[0.06] hover:border-white/15 bg-white/[0.02] hover:bg-white/[0.04]'
                          }
                        `}
                      >
                        <span
                          className="block text-sm font-bold leading-tight truncate"
                          style={{ color: color.value, fontFamily: settings.fontFamily, textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}
                        >
                          Exemplo de texto
                        </span>
                        <span className="block text-[11px] text-ice-dim/60 mt-1.5">{color.name}</span>
                        {selected && (
                          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-ice" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ================================================= */}
              {/* ESTILO */}
              {/* ================================================= */}

              <div>
                <div className="flex items-center gap-2 mb-3.5">
                  <Layout size={15} className="text-ice-dim" />
                  <label className="text-white/80 text-sm font-medium">Estilo de animação</label>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {(['word', 'linha', 'karaoke'] as const).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => {
                        update({ style });
                        setConfirmed(false);
                      }}
                      className={`
                        py-3 px-3 rounded-xl border text-center transition-all duration-200
                        ${settings.style === style
                          ? 'border-ice bg-ice/[0.08] text-ice'
                          : 'border-white/[0.06] text-ice-dim hover:border-white/15 hover:bg-white/[0.04]'
                        }
                      `}
                    >
                      <div className="text-xl mb-1">
                        {style === 'word' && '⚡'}
                        {style === 'linha' && '▬'}
                        {style === 'karaoke' && '🎤'}
                      </div>
                      <span className="text-xs font-medium">
                        {style === 'word' ? 'Palavra' : style === 'linha' ? 'Linha' : 'Karaokê'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ================================================= */}
              {/* TAMANHO / POSIÇÃO */}
              {/* ================================================= */}

              <div>
                <div className="flex items-center gap-2 mb-3.5">
                  <Sliders size={15} className="text-ice-dim" />
                  <label className="text-white/80 text-sm font-medium">Tamanho e posição</label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-ice-dim/70 text-xs">Tamanho</span>
                      <span className="text-white/85 text-xs font-mono">{settings.fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min="28"
                      max="80"
                      value={settings.fontSize}
                      onChange={(e) => {
                        update({ fontSize: parseInt(e.target.value) });
                        setConfirmed(false);
                      }}
                      className="w-full accent-ice h-1.5 rounded-full bg-white/10 appearance-none cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-ice-dim/70 text-xs">Altura</span>
                      <span className="text-white/85 text-xs font-mono">{settings.marginBottom}px</span>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="500"
                      value={settings.marginBottom}
                      onChange={(e) => {
                        update({ marginBottom: parseInt(e.target.value) });
                        setConfirmed(false);
                      }}
                      className="w-full accent-ice h-1.5 rounded-full bg-white/10 appearance-none cursor-pointer"
                    />
                  </div>

                  <div className="col-span-2">
                    <span className="text-ice-dim/70 text-xs block mb-2">Posição vertical</span>
                    <select
                      value={settings.position}
                      onChange={(e) => {
                        update({ position: e.target.value as typeof settings.position });
                        setConfirmed(false);
                      }}
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white/85 text-sm focus:border-ice focus:ring-1 focus:ring-ice outline-none transition-all"
                    >
                      <option value="bottom">Inferior</option>
                      <option value="center">Centro</option>
                      <option value="top">Superior</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* ================================================= */}
              {/* CONTORNO */}
              {/* ================================================= */}

              <div>
                <div className="flex items-center gap-2 mb-3.5">
                  <Square size={15} className="text-ice-dim" />
                  <label className="text-white/80 text-sm font-medium">Contorno</label>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-white/[0.02] rounded-xl border border-white/[0.06] p-4">
                  <div>
                    <span className="text-ice-dim/70 text-xs block mb-2">Cor</span>
                    <input
                      type="color"
                      value={settings.strokeColor}
                      onChange={(e) => {
                        update({ strokeColor: e.target.value });
                        setConfirmed(false);
                      }}
                      className="w-full h-10 rounded-lg border border-white/10 p-1 cursor-pointer bg-transparent hover:border-white/20 transition-all"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-ice-dim/70 text-xs">Espessura</span>
                      <span className="text-white/85 text-xs font-mono">{settings.strokeWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="8"
                      value={settings.strokeWidth}
                      onChange={(e) => {
                        update({ strokeWidth: parseInt(e.target.value) });
                        setConfirmed(false);
                      }}
                      className="w-full accent-ice h-1.5 rounded-full bg-white/10 appearance-none cursor-pointer mt-2.5"
                    />
                  </div>
                </div>
              </div>

              {/* ================================================= */}
              {/* FUNDO */}
              {/* ================================================= */}

              <div>
                <div className="flex items-center justify-between bg-white/[0.02] rounded-xl border border-white/[0.06] p-4">
                  <div>
                    <span className="block text-white/80 text-sm font-medium">Fundo da legenda</span>
                    <span className="block text-ice-dim/60 text-xs mt-0.5">
                      Adiciona um fundo semi-transparente atrás do texto
                    </span>
                  </div>

                  <label className="relative w-11 h-6 cursor-pointer shrink-0 ml-4">
                    <input
                      type="checkbox"
                      checked={settings.background}
                      onChange={(e) => {
                        update({ background: e.target.checked });
                        setConfirmed(false);
                      }}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 rounded-full peer-checked:bg-ice transition-all duration-300" />
                    <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all duration-300 peer-checked:translate-x-5" />
                  </label>
                </div>

                {settings.background && (
                  <div className="grid grid-cols-2 gap-3 mt-3 p-4 bg-white/[0.02] border border-white/[0.06] rounded-xl animate-in slide-in-from-top-2 duration-200">
                    <div>
                      <span className="text-ice-dim/70 text-xs block mb-2">Cor do fundo</span>
                      <input
                        type="color"
                        value={
                          settings.backgroundColor === 'transparente' || settings.backgroundColor === 'transparent'
                            ? '#000000'
                            : settings.backgroundColor
                        }
                        onChange={(e) => {
                          update({ background: true, backgroundColor: e.target.value });
                          setConfirmed(false);
                        }}
                        className="w-full h-10 rounded-lg border border-white/10 p-1 cursor-pointer bg-transparent hover:border-white/20 transition-all"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-ice-dim/70 text-xs">Opacidade</span>
                        <span className="text-white/85 text-xs font-mono">
                          {Math.round(settings.backgroundOpacity * 100)}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={settings.backgroundOpacity}
                        onChange={(e) => update({ backgroundOpacity: parseFloat(e.target.value) })}
                        className="w-full accent-ice h-1.5 rounded-full bg-white/10 appearance-none cursor-pointer mt-2.5"
                      />
                    </div>
                  </div>
                )}
              </div>
            </fieldset>
          </div>
        </div>

        {/* ===================================================== */}
        {/* RODAPÉ */}
        {/* ===================================================== */}

        <div className="flex justify-between items-center px-7 lg:px-8 py-5 border-t border-white/[0.06] sticky bottom-0 bg-[#0B0E14]/95 backdrop-blur-sm">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-white/[0.06] text-ice-dim text-sm font-grotesk font-bold hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            Fechar
          </button>

          {!confirmed ? (
            <button
              type="button"
              disabled={!settings.enabled}
              onClick={handleConfirm}
              className="px-5 py-2.5 rounded-xl bg-ice text-black text-sm font-grotesk font-bold hover:shadow-lg hover:shadow-ice/20 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Check size={16} />
              Confirmar escolha
            </button>
          ) : (
            <button
              type="button"
              onClick={handleDownload}
              className="px-5 py-2.5 rounded-xl bg-emerald-400 text-black text-sm font-grotesk font-bold hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-200 flex items-center gap-2"
            >
              <Download size={16} />
              Baixar vídeo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}