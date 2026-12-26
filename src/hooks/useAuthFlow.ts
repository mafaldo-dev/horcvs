// src/hooks/useAuthFlow.ts
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api, ApiError } from '../lib/api';
import type { Credentials, RegisterData } from '../types';


export function useAuthFlow() {
  const navigate = useNavigate();
  const {
    login,
    register,
    verifyEmail,
    resendeVerificationCode,
    email: pendingEmail, // já persistido no context
  } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

 const submitLogin = useCallback(
  async ({ email, password }: Credentials) => {
    setError('');
    setLoading(true);

    try {
      const response = await api.post<{
        token: string;
        email: string;
        username: string;
      }>('/auth/login', { email, password });

      login(response.token, response.username, response.email);

      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Credenciais inválidas'
      );
      throw err;
    } finally {
      setLoading(false);
    }
  },
  [login, navigate]
);

  const submitRegister = useCallback(
    async ({ name, email, password, terms_accepted }: RegisterData) => {
      setError('');
      setLoading(true);
      try {
        await register(name, email, password, terms_accepted);
        navigate('/verificar-email'); // ou setShowVerification(true), se preferir modal
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao criar conta');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [register, navigate]
  );

  const submitVerification = useCallback(
    async (code: string) => {
      if (!pendingEmail) {
        setError('E-mail não encontrado, volte e cadastre-se novamente.');
        return;
      }
      setError('');
      setLoading(true);
      try {
        await verifyEmail(pendingEmail, code);
        navigate('/dashboard');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Código inválido');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [pendingEmail, verifyEmail, navigate]
  );

  const resendCode = useCallback(async () => {
    if (!pendingEmail) return;
    setError('');
    try {
      await resendeVerificationCode(pendingEmail);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao reenviar código');
      throw err;
    }
  }, [pendingEmail, resendeVerificationCode]);

  return { loading, error, pendingEmail, submitLogin, submitRegister, submitVerification, resendCode, setError };
}