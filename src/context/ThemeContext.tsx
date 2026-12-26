import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type {
  ThemeMode,
  ThemeAccent,
  ThemeContextValue,
} from "../types";

const MODES: ThemeMode[] = ["dark", "light", "ice"];

const ACCENTS: ThemeAccent[] = [
  "default",
  "orange",
  "blue",
  "pink",
  "green",
  "red",
];

const STORAGE_MODE_KEY = "app-theme-mode";
const STORAGE_ACCENT_KEY = "app-theme-accent";

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialMode(): ThemeMode {
  if (typeof window === "undefined") {
    return "dark";
  }

  const saved = localStorage.getItem(STORAGE_MODE_KEY);

  return saved && MODES.includes(saved as ThemeMode)
    ? (saved as ThemeMode)
    : "dark";
}

function getInitialAccent(): ThemeAccent {
  if (typeof window === "undefined") {
    return "default";
  }

  const saved = localStorage.getItem(STORAGE_ACCENT_KEY);

  return saved && ACCENTS.includes(saved as ThemeAccent)
    ? (saved as ThemeAccent)
    : "default";
}

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [mode, setMode] = useState<ThemeMode>(getInitialMode);
  const [accent, setAccent] =
    useState<ThemeAccent>(getInitialAccent);

  useEffect(() => {
    const root = document.documentElement;

    /*
     * Define o modo global.
     *
     * Exemplos:
     * data-theme="dark"
     * data-theme="light"
     * data-theme="ice"
     */
    root.setAttribute("data-theme", mode);

    /*
     * O Ice não possui accent.
     *
     * Dark e Light possuem.
     */
    if (mode === "ice") {
      root.removeAttribute("data-accent");
    } else {
      root.setAttribute("data-accent", accent);
    }

    /*
     * Persistência
     */
    localStorage.setItem(STORAGE_MODE_KEY, mode);
    localStorage.setItem(STORAGE_ACCENT_KEY, accent);
  }, [mode, accent]);

  /*
   * Caso o usuário esteja no Ice e selecione outro modo,
   * o accent anteriormente escolhido continua salvo.
   *
   * Exemplo:
   *
   * Black + Orange
   *     ↓
   * Ice
   *     ↓
   * White
   *
   * Resultado:
   * White + Orange
   */

  const value: ThemeContextValue = {
    mode,
    accent,

    setMode,
    setAccent,

    modes: MODES,
    accents: ACCENTS,

    accentEnabled: mode !== "ice",
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);

  if (!ctx) {
    throw new Error(
      "useTheme precisa estar dentro de <ThemeProvider>"
    );
  }

  return ctx;
}

