import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Lock,
} from 'lucide-react';

import logo from '../assets/images/logo.ico';
import { api } from '../lib/api';

type ResetStep = 'email' | 'code' | 'reset';

export default function ForgotPasswordPage() {
  // =========================================================
  // CONTROLE DAS 3 ETAPAS
  // email -> code -> reset
  // =========================================================
  const [step, setStep] = useState<ResetStep>('email');

  // =========================================================
  // DADOS DO RESET
  // =========================================================
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');

  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // =========================================================
  // ESTADOS
  // =========================================================
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getErrorMessage = (
    err: any,
    fallback: string
  ) => {
    return (
      err?.response?.data?.detail ||
      err?.message ||
      fallback
    );
  };

  const handleSubmitEmail = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError('');

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError('Preencha seu e-mail.');
      return;
    }

    try {
      setLoading(true);

      await api.post('/auth/forgot-password', {
        email: cleanEmail,
      });

      setStep('code');

    } catch (err: any) {
      console.error(
        'Erro ao solicitar redefinição de senha:',
        err
      );

      setError(
        getErrorMessage(
          err,
          'Não foi possível enviar o código. Tente novamente.'
        )
      );

    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError('');

    const cleanCode = code.trim();

    if (!cleanCode) {
      setError(
        'Digite o código que você recebeu por e-mail.'
      );
      return;
    }

    try {
      setLoading(true);

      await api.post('/auth/verify-reset-code', {
        email: email.trim().toLowerCase(),
        code: cleanCode,
      });

      setStep('reset');

    } catch (err: any) {
      console.error(
        'Erro ao verificar código:',
        err
      );

      setError(
        getErrorMessage(
          err,
          'Código incorreto ou expirado.'
        )
      );

    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError('');

    if (!newPassword || !confirmNewPassword) {
      setError(
        'Preencha os dois campos de senha.'
      );
      return;
    }

    if (newPassword.length < 6) {
      setError(
        'A nova senha precisa ter no mínimo 6 caracteres.'
      );
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setError(
        'A nova senha e a confirmação não são iguais.'
      );
      return;
    }

    try {
      setLoading(true);

      await api.post('/auth/reset-password', {
        email: email.trim().toLowerCase(),
        code: code.trim(),
        new_password: newPassword,
      });

      alert('Senha redefinida com sucesso!');

      window.location.href = '/auth';

    } catch (err: any) {
      console.error(
        'Erro ao redefinir senha:',
        err
      );

      setError(
        getErrorMessage(
          err,
          'Não foi possível redefinir sua senha.'
        )
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">

      <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-md">

        {/* =====================================================
            LOGO / TÍTULO
           ===================================================== */}

        <div className="text-center mb-8">

          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">

            <img
              src={logo}
              alt="Logo GS Shorts"
            />

          </div>

          <h1 className="font-grotesk text-3xl font-bold text-ice">

            {step === 'email' && 'Redefinir senha'}

            {step === 'code' && 'Verificar código'}

            {step === 'reset' && 'Nova senha'}

          </h1>

          <p className="text-ice-dim mt-2">

            {step === 'email' &&
              'Informe seu e-mail e enviaremos um código para confirmar a redefinição.'}

            {step === 'code' &&
              `Enviamos um código de confirmação para ${email}.`}

            {step === 'reset' &&
              'Digite sua nova senha para concluir a redefinição.'}

          </p>

        </div>

        {/* =====================================================
            ERRO
           ===================================================== */}

        {error && (
          <div className="bg-danger/10 border border-danger/30 rounded-xl p-4 text-danger text-sm mb-6">
            {error}
          </div>
        )}

        {/* =====================================================
            ETAPA 1
            E-MAIL
           ===================================================== */}

        {step === 'email' && (
          <form
            onSubmit={handleSubmitEmail}
            className="space-y-5"
          >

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
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="w-full bg-transparent border border-border rounded-xl px-5 py-4 pl-12 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
                  placeholder="seu@email.com"
                  disabled={loading}
                />

              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-4 bg-ice text-black font-grotesk font-bold rounded-xl transition-all hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >

              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  Enviar código
                  <ArrowRight size={18} />
                </>
              )}

            </button>

          </form>
        )}

        {/* =====================================================
            ETAPA 2
            CÓDIGO
           ===================================================== */}

        {step === 'code' && (
          <form
            onSubmit={handleVerifyCode}
            className="space-y-5"
          >

            {/* AVISO DO E-MAIL */}

            <div className="bg-ice/10 border border-ice/20 rounded-xl p-4 text-ice text-sm flex items-start gap-3">

              <CheckCircle2
                size={20}
                className="shrink-0 mt-0.5"
              />

              <div>

                <p className="font-medium mb-1">
                  Código enviado
                </p>

                <p className="text-ice-dim">
                  Verifique sua caixa de entrada.

                  <span className="text-ice font-medium">
                    {' '}O código pode ter ido para a caixa de spam ou lixo eletrônico.
                  </span>
                </p>

              </div>

            </div>

            {/* CÓDIGO */}

            <div>

              <label className="block text-ice-dim text-sm font-medium mb-1.5">
                Código de confirmação
              </label>

              <div className="relative">

                <ShieldCheck
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-dim"
                />

                <input
                  type="text"
                  value={code}
                  onChange={(e) =>
                    setCode(
                      e.target.value.replace(/\D/g, '')
                    )
                  }
                  className="w-full bg-transparent border border-border rounded-xl px-5 py-4 pl-12 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all text-center tracking-[0.35em]"
                  placeholder="000000"
                  maxLength={6}
                  disabled={loading}
                />

              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-4 bg-ice text-black font-grotesk font-bold rounded-xl transition-all hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >

              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                  Verificando...
                </>
              ) : (
                <>
                  Confirmar código
                  <ArrowRight size={18} />
                </>
              )}

            </button>

            {/* VOLTAR PARA E-MAIL */}

            <button
              type="button"
              onClick={() => {
                setStep('email');
                setCode('');
                setError('');
              }}
              className="w-full text-sm text-ice-dim hover:text-ice transition-colors"
            >
              Alterar e-mail
            </button>

          </form>
        )}

        {/* =====================================================
            ETAPA 3
            NOVA SENHA
           ===================================================== */}

        {step === 'reset' && (
          <form
            onSubmit={handleResetPassword}
            className="space-y-5"
          >

            {/* NOVA SENHA */}

            <div>

              <label className="block text-ice-dim text-sm font-medium mb-1.5">
                Nova senha
              </label>

              <div className="relative">

                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-dim"
                />

                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(e.target.value)
                  }
                  className="w-full bg-transparent border border-border rounded-xl px-5 py-4 pl-12 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
                  placeholder="••••••••"
                  disabled={loading}
                />

              </div>

            </div>

            {/* CONFIRMAR SENHA */}

            <div>

              <label className="block text-ice-dim text-sm font-medium mb-1.5">
                Confirmar nova senha
              </label>

              <div className="relative">

                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-dim"
                />

                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) =>
                    setConfirmNewPassword(e.target.value)
                  }
                  className="w-full bg-transparent border border-border rounded-xl px-5 py-4 pl-12 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
                  placeholder="••••••••"
                  disabled={loading}
                />

              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-4 bg-ice text-black font-grotesk font-bold rounded-xl transition-all hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >

              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  Redefinir senha
                  <ArrowRight size={18} />
                </>
              )}

            </button>

          </form>
        )}

        {/* =====================================================
            VOLTAR PARA LOGIN
           ===================================================== */}

        <p className="text-center text-ice-dim text-sm mt-6">

          Lembrou a senha?{' '}

          <Link
            to="/auth"
            className="text-accent hover:underline font-medium"
          >
            Voltar para o login
          </Link>

        </p>

      </div>

    </div>
  );
}