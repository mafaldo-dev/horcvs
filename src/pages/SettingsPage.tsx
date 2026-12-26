import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  User,
  Shield,
  SlidersHorizontal,
  CreditCard,
  ShoppingBag,
  LifeBuoy,
  LogOut,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

import DeleteAccountModal from '../components/settings/DeleteAccountModal';
import SignPlans from '../components/dashboard/plans/SignPlans';
import GeneralSettings from '../components/settings/GeneralAccount';
import ProfileSettings from '../components/settings/ProfileAccount';
import SecuritySettings from '../components/settings/SecurityAccount';
import SupportSettings from '../components/settings/SupportAccount';
import Purchases from '../components/dashboard/purchases/Purchases';

type TabId =
  | 'general'
  | 'profile'
  | 'security'
  | 'support'
  | 'sign-plans'
  | 'purchases';

export default function Settings() {
  const { user, refreshUser, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState<TabId>('general');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [settings, setSettings] = useState({
    name: user?.username || '',
    email: user?.email || '',
  });

  useEffect(() => {
    document.title = 'Configurações - HORCVS CLIPES';
  }, []);

  useEffect(() => {
    setSettings((prev) => ({
      ...prev,
      name: user?.username || '',
      email: user?.email || '',
    }));
  }, [user]);

  useEffect(() => {
    const tab = searchParams.get('activeTab');

    if (
      tab === 'general' ||
      tab === 'profile' ||
      tab === 'security' ||
      tab === 'support' ||
      tab === 'sign-plans' ||
      tab === 'purchases'
    ) {
      setActiveTab(tab);
      return;
    }
    setActiveTab('general');
  }, [searchParams]);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    setSearchParams({ activeTab: tab });
  };

  const handleChange = (key: 'name' | 'email', value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    try {
      await refreshUser();
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navTabs: { id: TabId; label: string; icon: typeof User }[] = [
    { id: 'general', label: 'Gerais', icon: SlidersHorizontal },
    { id: 'profile', label: 'Perfil', icon: User },
  ];

  return (
    <div className="max-w-full mx-auto px-4 py-8 space-y-8">
      {/* Cabeçalho */}
      <div>
        <h1 className="font-grotesk text-3xl font-bold">Configurações</h1>
        <p className="text-ice-dim mt-1">Gerencie sua conta e preferências</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="md:w-56 flex-shrink-0">
          <div className="bg-surface border border-border rounded-2xl p-2 flex flex-col">
            <div className="space-y-1">
              {/* Gerais e Perfil */}
              {navTabs.map((tab) => {
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`w-full cursor-pointer flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-ice text-black'
                        : 'text-ice-dim hover:text-ice hover:bg-surface2'
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}

              {/* Planos */}
              <button
                type="button"
                onClick={() => handleTabChange('sign-plans')}
                className={`w-full cursor-pointer flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'sign-plans'
                    ? 'bg-ice text-black'
                    : 'text-ice-dim hover:text-ice hover:bg-surface2'
                }`}
              >
                <CreditCard size={18} />
                Planos
              </button>

              {/* Compras */}
              <button
                type="button"
                onClick={() => handleTabChange('purchases')}
                className={`w-full flex cursor-pointer items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'purchases'
                    ? 'bg-ice text-black'
                    : 'text-ice-dim hover:text-ice hover:bg-surface2'
                }`}
              >
                <ShoppingBag size={18} />
                Compras
              </button>

              {/* Suporte */}
              <button
                type="button"
                onClick={() => handleTabChange('support')}
                className={`w-full flex cursor-pointer items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'support'
                    ? 'bg-ice text-black'
                    : 'text-ice-dim hover:text-ice hover:bg-surface2'
                }`}
              >
                <LifeBuoy size={18} />
                Suporte
              </button>

              {/* Segurança */}
              <button
                type="button"
                onClick={() => handleTabChange('security')}
                className={`w-full flex cursor-pointer items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'security'
                    ? 'bg-ice text-black'
                    : 'text-ice-dim hover:text-ice hover:bg-surface2'
                }`}
              >
                <Shield size={18} />
                Segurança
              </button>
            </div>

            {/* Sair */}
            <div className="mt-2 pt-2 border-t border-border">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex cursor-pointer items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-danger hover:bg-danger/10 transition-all"
              >
                <LogOut size={18} />
                Sair
              </button>
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="flex-1">
          <div className="m-auto bg-surface border border-border rounded-2xl w-[70vw] p-6">
            {/* Gerais */}
            {activeTab === 'general' && (
              <GeneralSettings onSave={handleSave} />
            )}

            {/* Perfil */}
            {activeTab === 'profile' && (
              <ProfileSettings
                name={settings.name}
                email={settings.email}
                onChange={handleChange}
                onSave={handleSave}
              />
            )}

            {/* Suporte */}
            {activeTab === 'support' && <SupportSettings />}

            {/* Segurança */}
            {activeTab === 'security' && (
              <SecuritySettings
                onDeleteAccount={() => setDeleteModalOpen(true)}
                onSave={handleSave}
              />
            )}

            {/* Planos */}
            {activeTab === 'sign-plans' && <SignPlans />}

            {/* Compras */}
            {activeTab === 'purchases' && <Purchases />}
          </div>
        </div>
      </div>

      {/* Exclusão da conta */}
      <DeleteAccountModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
      />
    </div>
  );
}