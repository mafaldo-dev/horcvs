import { useState } from 'react';
import { MoreVertical, Clock, Film } from 'lucide-react';
import type { VideoJobCardProps } from '../../types';
import VideoOptionsMenu from './VideoOptionsMenu';

function formatDateTime(value?: string | number): string {
  if (!value) return '—';

  const n = Number(value);
  const d = Number.isNaN(n)
    ? new Date(value)        // string ISO
    : new Date(n * 1000);    // timestamp em segundos

  if (Number.isNaN(d.getTime())) return '—';

  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function VideoJobCard({ job, onClick, onDelete }: VideoJobCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
 
  const shortsCount = job.shorts_count ?? 0;

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden hover:border-ice-dim transition-colors">
      {/* Thumbnail */}
      <button
        type="button"
        onClick={onClick}
        className="relative w-full aspect-video bg-black block group"
      >
        {job.thumbnail ? ( // ajuste conforme seu types.ts real
          <img
            src={job.thumbnail}
            alt={job.video_title || 'Vídeo processado'}
            className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ice-dim/40">
            <Film size={32} />
          </div>
        )}

        {/* Status - topo esquerdo */}
        <span className="absolute top-3 left-3 font-mono text-xs font-bold bg-black/75 border border-white/10 text-success px-2.5 py-1 rounded-md">
          ✓ Concluído
        </span>

        {/* Expiração - topo direito */}
        <span className="absolute top-3 right-3 font-mono text-xs bg-black/75 border border-white/10 text-ice-dim px-2.5 py-1 rounded-md flex items-center gap-1">
          <Clock size={12} />
          {`Espira em: ${job.expires_in_hours}hrs`} 
        </span>
      </button>

      {/* Rodapé do card */}
      <div className="p-4 flex items-center justify-between gap-3">
        <span className="text-ice-dim text-xs">
          {formatDateTime(job.created_at)} {/* ajuste conforme seu types.ts real */}
        </span>

        <div className="flex items-center gap-2 relative">
          <span className="font-mono text-xs font-bold text-ice">
            {shortsCount} short{shortsCount !== 1 ? 's' : ''}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((v) => !v);
            }}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-ice-dim hover:text-ice hover:bg-white/5 transition-all"
            aria-label="Opções do vídeo"
          >
            <MoreVertical width={16}/>
          </button>
          {menuOpen && (
            <VideoOptionsMenu
              job_id={job.id}
              onClose={() => setMenuOpen(false)}
              onDeleted={() => {
                onDelete(job.id);
                setMenuOpen(false);
              }}
            />)}
        </div>
      </div>
    </div>
  );
}