
import { useState } from 'react';
import {
  useTheme
} from '../../context/ThemeContext';
import type { ThemeMode, ThemeAccent } from '../../types';

interface GeneralSettingsProps {
  onSave: () => Promise<void>;
}

const MODE_LABELS: Record<ThemeMode, string> = {
  dark: 'Black',
  light: 'White',
  ice: 'Ice',
};

const MODE_DESCRIPTIONS: Record<ThemeMode, string> = {
  dark: 'Tema escuro',
  light: 'Tema claro',
  ice: 'Tema gelo',
};

const ACCENT_LABELS: Record<ThemeAccent, string> = {
  default: 'Ice',
  orange: 'Orange',
  blue: 'Blue',
  pink: 'Pink',
  green: 'Green',
  red: 'Red',
};

const ACCENT_SWATCH_CLASS: Record<ThemeAccent, string> = {
  default: 'bg-[#DCEEF3]',
  orange: 'bg-orange-500',
  blue: 'bg-blue-500',
  pink: 'bg-pink-500',
  green: 'bg-green-500',
  red: 'bg-red-500',
};

export default function GeneralSettings({
  onSave,
}: GeneralSettingsProps) {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
  });

  const {
    mode,
    accent,
    setMode,
    setAccent,
    modes,
    accents,
    accentEnabled,
  } = useTheme();

  const handleChange = (
    key: keyof typeof settings,
    value: boolean
  ) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = async () => {
    await onSave();
  };

  return (
    <div className="space-y-8">

      {/* Aparência */}
      <div className="space-y-5">
        <div>
          <h3 className="font-grotesk font-bold text-lg">
            Aparência
          </h3>

          <p className="text-ice-dim text-sm mt-1">
            Personalize a aparência da plataforma.
          </p>
        </div>

        {/* Modos */}
        <div className="space-y-3">
          <h4 className="font-medium">
            Tema
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {modes.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`
                  relative p-4 rounded-xl border text-left
                  transition-all duration-200
                  ${
                    mode === m
                      ? 'border-accent bg-accent/10'
                      : 'border-border hover:border-ice/40 hover:bg-surface2'
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <span className="font-grotesk font-bold">
                    {MODE_LABELS[m]}
                  </span>

                  {mode === m && (
                    <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                  )}
                </div>

                <p className="text-ice-dim text-xs mt-1">
                  {MODE_DESCRIPTIONS[m]}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Cores */}
        {accentEnabled && (
          <div className="space-y-3">
            <div>
              <h4 className="font-medium">
                Cor de destaque
              </h4>

              <p className="text-ice-dim text-sm mt-1">
                Escolha a cor principal da interface.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {accents.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAccent(a)}
                  title={ACCENT_LABELS[a]}
                  className={`
                    group flex items-center gap-2
                    px-3 py-2 rounded-lg
                    border transition-all
                    ${
                      accent === a
                        ? 'border-accent bg-accent/10'
                        : 'border-border hover:bg-surface2'
                    }
                  `}
                >
                  <span
                    className={`
                      w-5 h-5 rounded-full
                      ${ACCENT_SWATCH_CLASS[a]}
                      ${
                        accent === a
                          ? 'ring-2 ring-accent ring-offset-2 ring-offset-background'
                          : ''
                      }
                    `}
                  />

                  <span className="text-sm">
                    {ACCENT_LABELS[a]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Separador */}
      <div className="border-t border-border" />

      {/* Notificações */}
      <div className="space-y-4">
        <h3 className="font-grotesk font-bold text-lg">
          Notificações
        </h3>

        <div className="flex items-center justify-between py-3 border-b border-border">
          <div>
            <h4 className="font-medium">
              Notificações por e-mail
            </h4>

            <p className="text-ice-dim text-sm">
              Receba atualizações sobre seus Shorts
            </p>
          </div>

          <label className="relative w-10 h-5.5 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) =>
                handleChange(
                  'emailNotifications',
                  e.target.checked
                )
              }
              className="sr-only peer"
            />

            <div className="w-10 h-5.5 bg-border rounded-full peer-checked:bg-ice transition-colors" />

            <div className="absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-background rounded-full transition-transform peer-checked:translate-x-4.5" />
          </label>
        </div>

        <div className="flex items-center justify-between py-3">
          <div>
            <h4 className="font-medium">
              Notificações push
            </h4>

            <p className="text-ice-dim text-sm">
              Alertas em tempo real no navegador
            </p>
          </div>

          <label className="relative w-10 h-5.5 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.pushNotifications}
              onChange={(e) =>
                handleChange(
                  'pushNotifications',
                  e.target.checked
                )
              }
              className="sr-only peer"
            />

            <div className="w-10 h-5.5 bg-border rounded-full peer-checked:bg-ice transition-colors" />

            <div className="absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-background rounded-full transition-transform peer-checked:translate-x-4.5" />
          </label>
        </div>
      </div>

      {/* Salvar */}
      <div className="pt-6 border-t border-border mt-6">
        <button
          onClick={handleSave}
          className="flex m-auto w-53 px-6 py-4 bg-ice text-black font-grotesk font-bold rounded-xl transition-all hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 items-center justify-center gap-2"
        >
          <span>Salvar alterações</span>
        </button>
      </div>
    </div>
  );
}

