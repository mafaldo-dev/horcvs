import { useTheme } from "../../context/ThemeContext";
import type { ThemeMode, ThemeAccent } from "../../types";

const MODE_LABELS: Record<ThemeMode, string> = {
  dark: "Black",
  light: "White",
  ice: "Ice",
};

const ACCENT_SWATCH_CLASS: Record<ThemeAccent, string> = {
  default: "bg-[#DCEEF3]",
  orange: "bg-orange-500",
  blue: "bg-blue-500",
  pink: "bg-pink-500",
  green: "bg-green-500",
  red: "bg-red-500",
};

export default function ThemeToggle() {
  const { mode, accent, setMode, setAccent, modes, accents, accentEnabled } = useTheme();

  return (
    <div className="flex flex-col gap-3 p-3 rounded-lg bg-surface border border-border">
      {/* Seletor de modo */}
      <div className="flex gap-2">
        {modes.map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${
              mode === m
                ? "bg-accent text-accent-text border-accent"
                : "border-border text-ice hover:bg-surface2"
            }`}
          >
            {MODE_LABELS[m]}
          </button>
        ))}
      </div>

      {/* Swatches de accent (some no modo ice) */}
      {accentEnabled && (
        <div className="flex gap-2">
          {accents.map((a) => (
            <button
              key={a}
              onClick={() => setAccent(a)}
              title={a}
              className={`w-6 h-6 rounded-full border-2 transition-colors ${ACCENT_SWATCH_CLASS[a]} ${
                accent === a ? "border-ice" : "border-transparent"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}