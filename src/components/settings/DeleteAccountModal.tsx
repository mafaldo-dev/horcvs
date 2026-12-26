import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import dangerIcon from '../../assets/images/danger.png';
import { api, ApiError } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface DeleteAccountModalProps {
  open: boolean;
  onClose: () => void;
}

const DELETE_WARNING =
  'Ao confirmar, sua conta será desativada por 30 dias. Fazendo login novamente nesse período, ela é reativada automaticamente. Sem login em 30 dias, todos os seus dados — vídeos, shorts gerados e informações da conta — são apagados de forma permanente.';

export default function DeleteAccountModal({ open, onClose }: DeleteAccountModalProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleClose = () => {
    if (loading) return;
    setPassword('');
    setError('');
    onClose();
  };

  const handleDelete = async () => {
    if (!password) {
      setError('Digite sua senha para confirmar.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await api.delete<{ deactivated: boolean }>('/auth/account', { password });

      // A conta foi só DESATIVADA no backend. Guardamos o aviso pra tela
      // de login exibir, já que o usuário vai ser deslogado na sequência.
      sessionStorage.setItem('account_deleted_notice', DELETE_WARNING);

      logout();
      navigate('/');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message || 'Senha incorreta.');
      } else {
        setError('Erro ao excluir conta.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-md bg-black border border-red-600/40 rounded-2xl p-8 shadow-2xl">
        {/* FECHAR */}
        <button
          type="button"
          onClick={handleClose}
          disabled={loading}
          className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all disabled:opacity-40"
          aria-label="Fechar"
        >
          <X size={18} />
        </button>

        {/* ÍCONE */}
        <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center">
          <img src={dangerIcon} alt="Aviso" className="w-14 h-14 object-contain" />
        </div>

        {/* TÍTULO */}
        <div className="text-center mb-6">
          <h2 className="font-grotesk text-2xl font-bold text-white">
            Excluir conta
          </h2>
          <p className="text-white/60 text-sm mt-2 leading-relaxed">
            Sua conta será desativada, não apagada na hora
          </p>
        </div>

        {/* AVISO */}
        <div className="flex items-start gap-3 bg-red-600/10 border border-red-600/30 rounded-xl p-4 mb-6">
          <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
          <p className="text-red-400 text-sm leading-relaxed">
            {DELETE_WARNING}
          </p>
        </div>

        {/* ERRO */}
        {error && (
          <div className="bg-red-600/10 border border-red-600/30 rounded-xl p-3 text-red-400 text-sm mb-5">
            {error}
          </div>
        )}

        {/* SENHA */}
        <div className="mb-6">
          <label className="block text-white/70 text-sm font-medium mb-1.5">
            Digite sua senha para confirmar
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleDelete();
            }}
            className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-3 text-white placeholder:text-white/30 focus:border-red-500 focus:shadow-[0_0_0_1px_rgba(239,68,68,0.4)] outline-none transition-all"
            placeholder="••••••••"
            disabled={loading}
            autoFocus
          />
        </div>

        {/* AÇÕES */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="flex-1 px-6 py-3 rounded-xl border border-white/20 text-white/80 font-medium hover:bg-white/5 transition-all disabled:opacity-40"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={loading || !password}
            className="flex-1 px-6 py-3 text-sm rounded-xl bg-red-600 text-white font-grotesk font-bold hover:bg-red-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Excluindo...
              </>
            ) : (
              'Confirmar exclusão'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}