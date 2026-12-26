import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';

import logo from "../assets/images/logo.ico"
import { useAuthFlow } from '../hooks/useAuthFlow';

export default function LoginPage() {
  const { loading, error, submitLogin } = useAuthFlow();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    if (!email || !password) return setLocalError('Preencha todos os campos');
    try {
      await submitLogin({ email, password });
    } catch { }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl">
            <img src={logo} alt="logo gs gshorts" />
          </div>
          <h1 className="font-grotesk text-3xl font-bold text-ice">Bem-vindo de volta</h1>
          <p className="text-ice-dim mt-2">Acesse sua conta para gerar Shorts incríveis</p>
        </div>

        {error && (
          <div className="bg-danger/10 border border-danger/30 rounded-xl p-4 text-danger text-sm mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-ice-dim text-sm font-medium mb-1.5">
              E-mail
            </label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-dim" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border border-border rounded-xl px-5 py-4 pl-12 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
                placeholder="seu@email.com"
                disabled={loading}
              />
            </div>
          </div>

          <div>
            <label className="block text-ice-dim text-sm font-medium mb-1.5">
              Senha
            </label>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-dim" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border border-border rounded-xl px-5 py-4 pl-12 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
                placeholder="••••••••"
                disabled={loading}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-ice-dim cursor-pointer">
              <input type="checkbox" className="accent-ice" />
              Lembrar-me
            </label>
            <Link to="/forgot-password" className="text-accent hover:underline">
              Esqueceu a senha?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-4 bg-ice text-black text-background font-grotesk font-bold rounded-xl transition-all hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                Entrando...
              </>
            ) : (
              <>
                Entrar
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-ice-dim text-sm mt-6">
          Não tem uma conta?{' '}
          <Link to="/auth?mode=register" className="text-accent hover:underline font-medium">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
}