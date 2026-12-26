// src/pages/VerifyEmailPage.tsx
import { useState } from 'react';
import { Mail, RefreshCw, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAuthFlow } from '../hooks/useAuthFlow';

export default function VerifyEmailPage() {
  const { email } = useAuth(); // agora vem do context, sempre certo
  const { loading, error, submitVerification, resendCode } = useAuthFlow();
  const [code, setCode] = useState('');
  const [resending, setResending] = useState(false);

  const handleVerify = async () => {
    if (code.length !== 6) return;
    try { await submitVerification(code); } catch {}
  };

  const handleResend = async () => {
    setResending(true);
    try { await resendCode(); } finally { setResending(false); }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-md">
        <div className="w-14 h-14 border border-accent/30 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <Mail size={24} className="text-accent" />
        </div>
        <div className="text-center mb-6">
          <h2 className="font-grotesk text-2xl font-bold text-ice">Confirme seu e-mail</h2>
          <p className="text-ice-dim text-sm mt-2">Enviamos um código para</p>
          <p className="text-ice font-medium mt-1 break-all">{email}</p>
        </div>

        {error && <div className="bg-danger/10 border border-danger/30 rounded-xl p-4 text-danger text-sm mb-5">{error}</div>}

        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
          onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
          className="w-full bg-transparent border border-border rounded-xl px-5 py-4 text-center text-ice text-2xl font-bold tracking-[0.5em] outline-none mb-5"
          placeholder="000000"
          autoFocus
        />

        <button
          onClick={handleVerify}
          disabled={loading || code.length !== 6}
          className="w-full px-6 py-4 bg-ice text-black font-grotesk font-bold rounded-xl disabled:opacity-40 flex items-center justify-center gap-2"
        >
          {loading ? 'Confirmando...' : (<><Check size={18} /> Confirmar e-mail</>)}
        </button>

        <div className="text-center mt-5">
          <button onClick={handleResend} disabled={resending} className="inline-flex items-center gap-2 text-accent hover:underline text-sm">
            <RefreshCw size={15} className={resending ? 'animate-spin' : ''} />
            {resending ? 'Enviando...' : 'Reenviar código'}
          </button>
        </div>
      </div>
    </div>
  );
}