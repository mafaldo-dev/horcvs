import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthFlow } from '../hooks/useAuthFlow';
import { Mail, User, Lock, ArrowRight } from 'lucide-react';
import logo from '../assets/images/logo.ico'

export default function RegisterPage() {
  const { loading, error, submitRegister } = useAuthFlow();
 
  const [localError, setLocalError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [termsChecked, setTermsChecked] = useState(false);
  const [privacyChecked, setPrivacyChecked] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Verifica se ambos os checkboxes estão marcados
  const isTermsAccepted = termsChecked && privacyChecked;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    const { name, email, password } = form;

    if (!name || !email || !password) return setLocalError('Preencha todos os campos');
    if (password.length < 6) return setLocalError('A senha deve ter pelo menos 6 caracteres');
    if (!isTermsAccepted) return setLocalError('Você precisa aceitar os Termos e a Política de Privacidade');

    try {
      await submitRegister({ 
        name, 
        email, 
        password, 
        terms_accepted: true  // Só vai chegar aqui se os dois estiverem marcados
      }); 
    } catch {
      // erro já está em `error`, vindo do hook
    }
  };

  return (
    <>
      <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
        <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-22 h-22 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl">
              <img src={logo} alt="logo HORCVS CLIPES" />
            </div>

            <h1 className="font-grotesk text-3xl font-bold text-ice">
              Crie sua conta
            </h1>

            <p className="text-ice-dim mt-2">
              Comece a gerar Shorts com IA hoje mesmo
            </p>
          </div>

          {error && (
            <div className="bg-danger/10 border border-danger/30 rounded-xl p-4 text-danger text-sm mb-6">
              {error}
            </div>
          )}

          {localError && (
            <div className="bg-danger/10 border border-danger/30 rounded-xl p-4 text-danger text-sm mb-6">
              {localError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* NOME */}
            <div>
              <label className="block text-ice-dim text-sm font-medium mb-1.5">
                Nome completo
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-dim"
                />

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-border rounded-xl px-5 py-4 pl-12 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
                  placeholder="Seu nome"
                  disabled={loading}
                />
              </div>
            </div>

            {/* E-MAIL */}
            <div>
              <label className="block text-ice-dim text-sm font-medium mb-1.5">
                E-mail
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-dim"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-border rounded-xl px-5 py-4 pl-12 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
                  placeholder="seu@email.com"
                  disabled={loading}
                />
              </div>
            </div>

            {/* SENHA */}
            <div>
              <label className="block text-ice-dim text-sm font-medium mb-1.5">
                Senha
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-dim"
                />

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-border rounded-xl px-5 py-4 pl-12 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
                  placeholder="Mínimo 6 caracteres"
                  disabled={loading}
                />
              </div>
            </div>

            {/* CHECKBOXES - TERMOS E POLÍTICA DE PRIVACIDADE */}
            <div className="space-y-3 pt-2">
              {/* Termos e Condições */}
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={termsChecked}
                  onChange={(e) => setTermsChecked(e.target.checked)}
                  className="mt-0.5 w-4 h-4 bg-transparent border-2 border-ice-dim rounded checked:bg-accent checked:border-accent focus:ring-accent focus:ring-2 focus:ring-offset-0 cursor-pointer transition-all"
                  disabled={loading}
                />
                <span className="text-ice-dim text-sm leading-relaxed">
                  Li e aceito os{' '}
                  <button
                    type="button"
                    className="text-accent hover:underline font-medium"
                    onClick={() => {/* Abrir modal dos Termos */}}
                  >
                    Termos e Condições de Uso
                  </button>
                </span>
              </label>

              {/* Política de Privacidade */}
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={privacyChecked}
                  onChange={(e) => setPrivacyChecked(e.target.checked)}
                  className="mt-0.5 w-4 h-4 bg-transparent border-2 border-ice-dim rounded checked:bg-accent checked:border-accent focus:ring-accent focus:ring-2 focus:ring-offset-0 cursor-pointer transition-all"
                  disabled={loading}
                />
                <span className="text-ice-dim text-sm leading-relaxed">
                  Li e aceito a{' '}
                  <button
                    type="button"
                    className="text-accent hover:underline font-medium"
                    onClick={() => {/* Abrir modal da Política de Privacidade */}}
                  >
                    Política de Privacidade
                  </button>
                </span>
              </label>

              {/* Indicador visual de que ambos são obrigatórios */}
              {(!termsChecked || !privacyChecked) && (
                <p className="text-ice-dim/60 text-xs mt-1">
                  * Ambos são obrigatórios para criar a conta
                </p>
              )}
            </div>

            {/* BOTÃO - Desabilitado se os checkboxes não estiverem marcados */}
            <button
              type="submit"
              className="w-full px-6 py-4 bg-ice text-black font-grotesk font-bold rounded-xl transition-all hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-ice disabled:hover:translate-y-0 flex items-center justify-center gap-2"
              disabled={loading || !isTermsAccepted}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                  Criando conta...
                </>
              ) : (
                <>
                  Criar conta
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-ice-dim text-sm mt-6">
            Já tem uma conta?{' '}
            <Link
              to="/auth?mode=login"
              className="text-accent hover:underline font-medium"
            >
              Faça login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}