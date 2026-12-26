import { useState, useRef } from 'react';
import { previewUrl } from '../../lib/api';
import type { ShortsGridModalProps } from '../../types';
import VideoOptionsMenu from './VideoOptionsMenu';

import { X, Play, Sparkles, Clock3, ArrowUpRight, Star, MoreVertical } from 'lucide-react';
import { formatMeta, getScorePercent, TOP_SCORE_THRESHOLD, scoreColor } from '../../utils/utilitarios';


export default function ShortsGridModal({
  job,
  onClose,
  onView,
  onDelete,
}: ShortsGridModalProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const topShortsRef = useRef<HTMLDivElement>(null);


  const scrollTopShorts = (direction: 'left' | 'right') => {
  if (!topShortsRef.current) return;

  const amount = direction === 'left' ? -320 : 320;

  topShortsRef.current.scrollBy({
    left: amount,
    behavior: 'smooth',
  });
};

  if (!job) return null;

  const shorts = job.shorts ?? [];

  const { aspect: cardAspect, label: formatLabel } = formatMeta(job.output_format);

  const topShorts = [...shorts]
    .filter((s) => getScorePercent(s.score) >= TOP_SCORE_THRESHOLD)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));

  const restShorts = [...shorts]
    .filter((s) => getScorePercent(s.score) < TOP_SCORE_THRESHOLD)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));

  const optionsMenu = onDelete ? (
    <div className="relative">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen((v) => !v);
        }}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.035] text-ice-dim transition-all hover:border-white/[0.16] hover:bg-white/[0.09] hover:text-ice"
        aria-label="Opções do vídeo"
      >
        <MoreVertical size={16} />
      </button>
      {menuOpen && (
        <VideoOptionsMenu
          job_id={job.id}
          onClose={() => setMenuOpen(false)}
          onDeleted={() => {
            onDelete(job.id);
            setMenuOpen(false);
            onClose();
          }}
        />
      )}
    </div>
  ) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#050708]/80 px-4 py-6 backdrop-blur-xl sm:px-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(190,233,240,0.09),transparent_42%)]" aria-hidden="true" />

      <div
        className="relative my-auto flex max-h-[calc(100vh-3rem)] w-full max-w-[1380px] flex-col overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0b0e10]/95 shadow-[0_32px_120px_rgba(0,0,0,0.7)]"
        role="dialog"
        aria-modal="true"
        aria-label="Shorts gerados"
      >
        <div className="flex items-start justify-between gap-6 border-b border-white/[0.07] px-6 py-6 sm:px-8 sm:py-7">
          <div className="min-w-0">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ice text-black shadow-[0_0_28px_rgba(220,238,243,0.18)]">
                <Sparkles size={16} strokeWidth={2.5} />
              </div>
              <span className="rounded-full border border-ice/10 bg-ice/[0.06] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ice-dim">
                {formatLabel} · Resultado da geração
              </span>
            </div>

            <h2 className="max-w-[720px] truncate font-grotesk text-2xl font-bold tracking-[-0.035em] text-ice sm:text-3xl">
              {job.video_title || 'Shorts gerados'}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs text-ice-dim">
              <span>{shorts.length} {shorts.length === 1 ? 'Short gerado' : 'Shorts gerados'}</span>
              <span className="h-1 w-1 rounded-full bg-ice-dim/40" aria-hidden="true" />
              <span>Prontos para revisão</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* fallback: se não houver shorts de baixo desempenho, o menu aparece aqui */}
            {restShorts.length === 0 && optionsMenu}

            <button
              type="button"
              onClick={onClose}
              className="group flex h-10 w-10 items-center cursor-pointer justify-center rounded-2xl border border-white/[0.08] bg-white/[0.035] text-ice-dim transition-all hover:border-white/[0.16] hover:bg-white/[0.09] hover:text-ice focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice/60"
              aria-label="Fechar"
            >
              <X size={18} className="transition-transform group-hover:rotate-90" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5 sm:p-8 space-y-9">

          {/* ===================================================== */}
          {/* MELHOR DESEMPENHO — carousel de destaque */}
          {/* ===================================================== */}

          {topShorts.length > 0 && (
            <section>
              <div className="mb-4 flex items-center gap-2">
                <div>
                  {topShorts.length > 0 && (
                    <button
                      type='button'
                      onClick={() => scrollTopShorts('left')} 
                      className='w-6 h-8 absolute z-[50] left-1 top-120 px-3 bg-transparent hover:bg-ice-dim hover:text-white border border-white/[0.08] bg-white/[0.055] cursor-pointer rounded-lg'>
                      <span className='font-bold text-xl  flex justify-center'>{"<"}</span>
                    </button>
                  )}
                </div>
                <Star size={13} className="fill-gold text-gold" />
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ice-dim">
                  Melhor desempenho
                </h3>
              </div>

              <div 
                ref={topShortsRef}
                className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {topShorts.map((short) => {
                  const duration = Math.floor((short.end ?? 0) - (short.start ?? 0));

                  return (
                    <div
                      key={short.index}
                      className="group relative flex w-64 shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#111619] shadow-[0_12px_35px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-ice/20 hover:shadow-[0_22px_55px_rgba(0,0,0,0.38)] sm:w-72"
                    >
                      <button
                        type="button"
                        onClick={() => onView(short)}
                        className={`relative ${cardAspect} w-full shrink-0 overflow-hidden bg-black text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ice`}
                        aria-label={`Ver Short ${short.index + 1}`}
                      >
                        <video
                          src={previewUrl(job.id, short.index)}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                          preload="metadata"
                          muted
                          playsInline
                          onLoadedMetadata={(e) => { e.currentTarget.currentTime = 0.1; }}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/20" />
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-black shadow-[0_10px_35px_rgba(0,0,0,0.38)] transition-all duration-300 group-hover:scale-110 group-hover:bg-ice">
                            <Play size={19} fill="currentColor" className="ml-0.5" />
                          </div>
                        </div>
                        <div className="absolute left-3 top-3 rounded-lg border border-white/10 bg-black/55 px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-wide text-ice backdrop-blur-md">
                          SHORT #{short.index + 1}
                        </div>
                        <div className={`absolute right-3 top-3 rounded-lg border border-white/10 bg-black/55 px-2.5 py-1.5 font-mono text-[10px] font-bold backdrop-blur-md ${scoreColor(short.score)}`}>
                          {short.score}%
                        </div>
                        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/60 px-2.5 py-1.5 font-mono text-[10px] text-ice backdrop-blur-md">
                          <Clock3 size={10} />
                          {duration}s
                        </div>
                      </button>

                      <div className="flex flex-1 flex-col gap-4 p-4">
                        <p className="line-clamp-2 min-h-[34px] text-[11px] leading-[1.55] text-ice-dim">
                          {short.text}
                        </p>
                        <button
                          type="button"
                          onClick={() => onView(short)}
                          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.055] font-grotesk text-[11px] font-bold tracking-wide text-ice transition-all hover:border-ice hover:bg-ice hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice/60"
                        >
                          Ver e personalizar
                          <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
                <div>
                  {topShorts.length > 0 && (
                    <button
                      type='button'
                      onClick={() => scrollTopShorts('right')} 
                      className='w-6 h-8 absolute right-2.5 top-120 px-3 bg-transparent hover:bg-ice-dim hover:text-white border border-white/[0.08] bg-white/[0.055] cursor-pointer rounded-lg'>
                      <span className='font-bold text-xl  flex justify-center'>{">"}</span>
                    </button>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* ===================================================== */}
          {/* DESEMPENHO MAIS BAIXO — faixa compacta + menu do job */}
          {/* ===================================================== */}

          {restShorts.length > 0 && (
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ice-dim/50">
                  Desempenho mais baixo
                </h3>
                {optionsMenu}
              </div>

              <div className="flex gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {restShorts.map((short) => {
                  const duration = Math.floor((short.end ?? 0) - (short.start ?? 0));

                  return (
                    <button
                      key={short.index}
                      type="button"
                      onClick={() => onView(short)}
                      aria-label={`Ver Short ${short.index + 1}`}
                      className={`group relative ${cardAspect} w-36 shrink-0 snap-start overflow-hidden rounded-2xl border border-white/[0.06] bg-black opacity-75 transition-all duration-200 hover:opacity-100 hover:border-ice-dim focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice/60 sm:w-40`}
                    >
                      <video
                        src={previewUrl(job.id, short.index)}
                        className="h-full w-full object-cover"
                        preload="metadata"
                        muted
                        playsInline
                        onLoadedMetadata={(e) => { e.currentTarget.currentTime = 0.1; }}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute left-2 top-2 rounded-md border border-white/10 bg-black/60 px-1.5 py-1 font-mono text-[9px] font-bold text-ice-dim backdrop-blur-md">
                        #{short.index + 1}
                      </div>
                      <div className={`absolute right-2 top-2 rounded-md border border-white/10 bg-black/60 px-1.5 py-1 font-mono text-[9px] font-bold backdrop-blur-md ${scoreColor(short.score)}`}>
                        {short.score}%
                      </div>
                      <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md border border-white/10 bg-black/60 px-1.5 py-1 font-mono text-[9px] text-ice-dim backdrop-blur-md">
                        <Clock3 size={9} />
                        {duration}s
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}