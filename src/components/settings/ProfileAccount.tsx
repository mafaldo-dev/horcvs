import { useRef, useState } from 'react';
import profile from '../../assets/images/profile.png';
import type { ProfileSettingsProps } from '../../types';
import { api, API_BASE } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';


export default function ProfileSettings({
  name,
  email,
  onChange,
  onSave,
}: ProfileSettingsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth()

  const [password, setPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const getPhotoUrl = (photo?: string | null) => {
    if (!photo) {
      return profile;
    }
    
    if (photo.startsWith('http://') || photo.startsWith('https://')) {
      return photo;
    }
    
    return `${API_BASE.replace(/\/$/, '')}/${photo.replace(/^\//, '')}`;
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const preview = URL.createObjectURL(file);
    setPhotoPreview(preview);
  };


  const handleSave = async () => {
    if (!password) {
      alert('Digite sua senha atual para confirmar as alterações.');
      return;
    }

    try {
      setSaving(true);

      /*
       * Verifica se existe uma nova foto selecionada
       */
      const file = fileInputRef.current?.files?.[0];

      /*
       * Se tiver foto, atualiza somente a foto
       */
      if (file) {
        const formData = new FormData();

        formData.append('password', password);
        formData.append('photo', file);

        await api.patch(
          '/auth/account/photo',
          formData
        );
      }

      await api.patch('/auth/account/username', {
        username: name,
        password,
      });

      onSave();

      alert('Alterações salvas com sucesso.');

      setPassword('');
    } catch (error: any) {
      console.error('Erro ao atualizar conta:', error);

      const message =
        error?.response?.data?.detail ||
        'Não foi possível atualizar sua conta.';

      alert(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Perfil */}
      <div className="flex items-center gap-4 pb-6 border-b border-border">

        <div className="w-16 h-16 bg-surface2 border border-border rounded-full flex items-center justify-center text-2xl overflow-hidden">
          <img
            src={photoPreview || getPhotoUrl(user?.photo)}
            alt="Ícone Profile"
            className="w-full h-full object-cover"
          />

        </div>

        <div>
          <h3 className="font-grotesk font-bold">
            {name || 'Usuário'}
          </h3>

          <p className="text-ice-dim text-sm">
            {email}
          </p>
        </div>

        <button
          type="button"
          onClick={handlePhotoClick}
          className="ml-auto text-sm text-ice-dim hover:text-ice transition-colors"
        >
          Alterar foto
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handlePhotoChange}
          className="hidden"
        />
      </div>

      {/* Dados */}
      <div className="space-y-4">

        <div>
          <label className="block text-ice-dim text-sm font-medium mb-1.5">
            Nome completo
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) =>
              onChange('name', e.target.value)
            }
            className="w-full bg-background border border-border rounded-xl px-5 py-3 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-ice-dim text-sm font-medium mb-1.5">
            E-mail
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) =>
              onChange('email', e.target.value)
            }
            className="w-full bg-background border border-border rounded-xl px-5 py-3 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
          />
        </div>

        {/* Senha de confirmação */}
        <div>
          <label className="block text-ice-dim text-sm font-medium mb-1.5">
            Senha atual
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            placeholder="Digite sua senha para confirmar"
            className="w-full bg-background border border-border rounded-xl px-5 py-3 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
          />
        </div>

      </div>

      {/* Salvar */}
      <div className="pt-6 border-t border-border mt-6">

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="flex m-auto w-53 px-6 py-4 bg-ice text-black font-grotesk font-bold rounded-xl transition-all hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? 'Salvando...' : 'Salvar alterações'}
        </button>

      </div>

    </div>
  );
}
