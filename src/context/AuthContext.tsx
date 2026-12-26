import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { api, ApiError } from "../lib/api";
import type { User } from "../types";

interface AuthContextValue {
  user: User | null;
  email: string | null;
  loading: boolean;
  isAuthenticated: boolean;

  refreshUser: () => Promise<void>;
  setCreditsBalance: (balance: number) => void;

  login: (token: string, username: string, email: string, photo?: string | any) => void;

  register: (
    username: string,
    email: string,
    password: string,
    terms_accepted: boolean
  ) => Promise<{ requires_verification: boolean; email: string }>;

  verifyEmail: (
    email: string,
    code: string
  ) => Promise<{ token: string; username: string }>;

  resendeVerificationCode: (email: string) => Promise<void>;

  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const [email, setEmail] = useState<string | null>(
    localStorage.getItem("gs_email")
  );

  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem("gs_token");

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const me = await api.get<User>("/auth/me");
      setUser(me);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        localStorage.removeItem("gs_token");
        localStorage.removeItem("gs_email");
        localStorage.removeItem("gs_username");

        setUser(null);
        setEmail(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const setCreditsBalance = useCallback((balance: number) => {
    setUser((prev) =>
      prev ? { ...prev, credits_balance: balance } : prev
    );
  }, []);

  const login = useCallback(
    (token: string, username: string, userEmail: string, userPhoto: string | any) => {
      
      localStorage.setItem("gs_token", token);
      localStorage.setItem("gs_email", userEmail);
      localStorage.setItem("gs_username", username);
      localStorage.setItem("gs_userphoto", userPhoto)

      setEmail(userEmail);

      refreshUser();
    },
    [refreshUser]
  );

  const register = useCallback(
    async (username: string, userEmail: string, password: string, terms_accepted: boolean) => {
      try {
        const response = await api.post<{
          requires_verification: boolean;
          email: string;
        }>("/auth/register", {
          username,
          email: userEmail,
          password,
          terms_accepted
        });

  
        localStorage.setItem("gs_email", response.email);
        localStorage.setItem("gs_username", username);

        setEmail(response.email);

        return response;
      } catch (error) {
        if (error instanceof ApiError) {
          throw new Error(error.message || "Erro ao criar conta");
        }

        throw new Error("Erro ao criar conta");
      }
    },
    []
  );

  const verifyEmail = useCallback(
    async (userEmail: string, code: string) => {
      try {
        const response = await api.post<{
          token: string;
          username: string;
        }>("/auth/verify-email", {
          email: userEmail,
          code,
        });

        localStorage.setItem("gs_token", response.token);
        localStorage.setItem("gs_email", userEmail);
        localStorage.setItem("gs_username", response.username);

        setEmail(userEmail);

        const me = await api.get<User>("/auth/me");

        setUser(me);

        return response;
      } catch (error) {
        if (error instanceof ApiError) {
          throw new Error(error.message || "Código de verificação inválido");
        }

        throw new Error("Erro ao verificar e-mail");
      }
    },
    []
  );

  const resendeVerificationCode = useCallback(
    async (userEmail: string) => {
      try {
        await api.post("/auth/resend-code", {
          email: userEmail,
        });
      } catch (error) {
        if (error instanceof ApiError) {
          throw new Error(
            error.message || "Erro ao reenviar código"
          );
        }

        throw new Error("Erro ao reenviar código");
      }
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem("gs_token");
    localStorage.removeItem("gs_email");
    localStorage.removeItem("gs_username");

    setUser(null);
    setEmail(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        email,
        loading,
        isAuthenticated: !!user,

        refreshUser,
        setCreditsBalance,

        register,
        verifyEmail,
        resendeVerificationCode,

        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  }

  return ctx;
}

