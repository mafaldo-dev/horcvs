// VideoOptionsMenu.tsx
import { useEffect, useRef, useState } from 'react';
import { Download, Trash2, Edit3, Frame, X } from 'lucide-react';
import type { JobMenuOpen } from '../../types';
import { api } from '../../lib/api';

export default function VideoOptionsMenu({
  job_id,
  isPremium,
  onDeleted,
  onClose,
}: JobMenuOpen) {
  const [qualityOpen, setQualityOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    function handleEsc(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose?.();
      }
    }
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
    if (confirmDelete) return;

    if (
      menuRef.current &&
      !menuRef.current.contains(event.target as Node)
    ) {
      onClose?.();
    }
  }

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, [onClose, confirmDelete]);

async function handleDelete() {
  console.log("🔥 ENTROU NO HANDLE DELETE");

  setDeleting(true);

  try {
    console.log("🔥 VAI CHAMAR API DELETE:", `/jobs/${job_id}`);

    const result = await api.delete(`/jobs/${job_id}`);

    console.log("🔥 DELETE RETORNOU:", result);

    onDeleted?.();
    setConfirmDelete(false);
    onClose?.();

  } catch (error) {
    console.error("🔥 ERRO NO DELETE:", error);
  } finally {
    setDeleting(false);
  }
}
  const itemClass = (enabled: boolean) =>
    `w-full px-4 py-3 flex items-center gap-3 text-left text-sm transition-colors ${enabled ? "text-ice hover:bg-white/5" : "text-ice-dim/40 cursor-not-allowed"
    }`;

  return (
    <>
      {/* Só o painel — sem botão de trigger, o pai já controla a montagem */}
      <div
        ref={menuRef}
        className="absolute -right-4 -top-47 z-50 w-56 bg-surface border border-border rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* DOWNLOAD */}
        <button type="button" disabled={!isPremium} className={itemClass(!!isPremium)}>
          <Download size={16} />
          <div className="flex-1">
            <p>Baixar vídeo completo</p>
            {!isPremium && <span className="text-[10px] text-accent">PREMIUM</span>}
          </div>
        </button>

        {/* EDITAR */}
        <button type="button" disabled={!isPremium} className={itemClass(!!isPremium)}>
          <Edit3 size={16} />
          <div className="flex-1">
            <p>Editar vídeo</p>
            {!isPremium && <span className="text-[10px] text-accent">PREMIUM</span>}
          </div>
        </button>

        {/* QUALIDADE */}
        <button
          type="button"
          disabled={!isPremium}
          onClick={() => isPremium && setQualityOpen((v) => !v)}
          className={itemClass(!!isPremium)}
        >
          <Frame size={16} />
          <div className="flex-1">
            <p>Qualidade</p>
            {!isPremium && <span className="text-[10px] text-accent">PREMIUM</span>}
          </div>
        </button>

        {isPremium && qualityOpen && (
          <div className="bg-black/20 border-t border-border">
            {["1080p", "720p", "480p"].map((q) => (
              <button
                key={q}
                type="button"
                className="w-full px-8 py-2 text-left text-xs text-ice-dim hover:text-ice hover:bg-white/5 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        <div className="h-px bg-border" />

        {/* EXCLUIR — único item funcional */}
        <button
          type="button"
          onClick={() => {
            setConfirmDelete(true);

          }}
          disabled={deleting}
          className="w-full px-4 py-3 flex items-center gap-3 text-left text-sm text-danger hover:bg-danger/10 transition-colors"
        >
          <Trash2 size={16} />
          <span>Excluir vídeo</span>
        </button>
      </div>

      {/* MODAL DE CONFIRMAÇÃO */}
      {confirmDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm bg-surface border border-border rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-danger/10 flex items-center justify-center">
                  <Trash2 size={20} className="text-danger" />
                </div>
                <div>
                  <h3 className="font-grotesk font-bold text-ice">Excluir vídeo</h3>
                  <p className="text-ice-dim text-xs mt-0.5">Esta ação não pode ser desfeita</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmDelete(false)
                }}
                disabled={deleting}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-ice-dim hover:text-ice hover:bg-white/5 transition-all"
              >
                <X size={17} />
              </button>
            </div>

            <p className="text-ice-dim text-sm leading-relaxed mb-6">
              Tem certeza que deseja excluir este processamento?
              O vídeo e os shorts gerados serão removidos permanentemente.
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setConfirmDelete(false)
                  onClose?.();
                }}
                disabled={deleting}
                className="flex-1 py-2.5 rounded-xl border border-border text-ice-dim text-sm hover:text-ice hover:border-ice-dim transition-all"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleDelete();
                }}
                disabled={deleting}
                className="flex-1 py-2.5 rounded-xl bg-danger text-white text-sm font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                {deleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Excluindo...
                  </>
                ) : (
                  <>
                    <Trash2 size={15} />
                    Excluir
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}