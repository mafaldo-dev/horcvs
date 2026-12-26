import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

import { UserMenu } from './UserMenu';
import logo from '../../assets/images/logo.png';

type OpenMenu = 'documentation' | 'products' | null;

const DOCUMENTATION_LINKS = [
  { href: '#', label: 'Documentação API', title: 'Em breve' },
  { href: '/about', label: 'Guia básico' },
  { href: '/legal', label: 'Termos de uso' },
  { href: '/legal', label: 'Política de privacidade' },
];

const PRODUCTS_LINKS = [
  { href: '/about', label: 'HORCVS CLIPES' },
  { href: 'https://www.guimansystem.com.br/', label: 'Konéxus', external: true },
  { href: 'https://www.guimansystem.com.br/', label: 'Supa Driver', external: true },
  { href: 'https://www.guimansystem.com.br/', label: 'Super Fin', external: true },
  { href: 'https://www.guimansystem.com.br/', label: 'DocSwift', external: true },
];

export function Header() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<OpenMenu>(null);

  const toggleMenu = (menu: 'documentation' | 'products') => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const toggleMobileSubmenu = (menu: 'documentation' | 'products') => {
    setMobileSubmenu(mobileSubmenu === menu ? null : menu);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileSubmenu(null);
  };

  return (
    <header className="relative border-b border-border">
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-12 md:py-6">
        {/* LOGO */}
        <Link to="/dashboard" className="flex items-center shrink-0">
          <img
            src={logo}
            alt="Logo da HORCVS CLIPES"
            className="h-7 sm:h-8 md:h-9 w-auto object-contain mr-2"
          />
          <h2 className="text-xl font-bold text-ice font-Changa One">HORCVS CLIPES</h2>
        </Link>

        {/* NAV DESKTOP */}
        <nav className="hidden md:flex items-center justify-center gap-6 lg:gap-14 text-sm font-medium text-ice">
          <ul className="flex items-center gap-6 lg:gap-14">
            {/* DOCUMENTAÇÃO */}
            <li className="text-lg lg:text-xl">
              <div className="relative">
                <button
                  type="button"
                  className={`hover:underline cursor-pointer rounded py-1 px-2 ${
                    openMenu === 'documentation' ? 'bg-ice-dim' : 'bg-transparent'
                  }`}
                  onClick={() => toggleMenu('documentation')}
                >
                  Documentação
                </button>

                {openMenu === 'documentation' && (
                  <ul className="absolute top-full left-0 mt-2 min-w-[220px] flex flex-col gap-2 px-4 py-3 rounded-lg bg-surface2 border border-border shadow-xl z-50">
                    {DOCUMENTATION_LINKS.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          title={link.title}
                          className="text-sm text-white hover:underline"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>

            {/* PRODUTOS */}
            <li className="text-lg lg:text-xl">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu('products')}
                  className={`hover:underline cursor-pointer rounded py-1 px-2 ${
                    openMenu === 'products' ? 'bg-ice-dim' : 'bg-transparent'
                  }`}
                >
                  Produtos
                </button>

                {openMenu === 'products' && (
                  <ul className="absolute top-full left-0 mt-2 min-w-[180px] flex flex-col gap-2 px-4 py-3 rounded-lg bg-surface2 border border-border shadow-xl z-50">
                    {PRODUCTS_LINKS.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          className="text-sm text-white hover:underline"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>

            {/* SOBRE */}
            <li>
              <a className="text-lg lg:text-xl text-white hover:underline" href="/about">
                Sobre
              </a>
            </li>

            {/* CONTATO */}
            <li>
              <a className="text-lg lg:text-xl text-white hover:underline" href="#">
                Contato
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <UserMenu />

          {/* BOTÃO MENU MOBILE */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-ice hover:bg-surface2 transition-all"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* MENU MOBILE */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-surface2 px-5 py-4">
          <ul className="flex flex-col gap-1 text-sm font-medium text-ice">
            {/* DOCUMENTAÇÃO */}
            <li>
              <button
                type="button"
                onClick={() => toggleMobileSubmenu('documentation')}
                className="w-full flex items-center justify-between py-2.5 text-left text-base"
              >
                Documentação
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    mobileSubmenu === 'documentation' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileSubmenu === 'documentation' && (
                <ul className="flex flex-col gap-2 pl-4 pb-2">
                  {DOCUMENTATION_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        title={link.title}
                        onClick={closeMobileMenu}
                        className="block py-1.5 text-sm text-ice/70 hover:text-ice"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* PRODUTOS */}
            <li className="border-t border-border">
              <button
                type="button"
                onClick={() => toggleMobileSubmenu('products')}
                className="w-full flex items-center justify-between py-2.5 text-left text-base"
              >
                Produtos
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    mobileSubmenu === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileSubmenu === 'products' && (
                <ul className="flex flex-col gap-2 pl-4 pb-2">
                  {PRODUCTS_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        onClick={closeMobileMenu}
                        className="block py-1.5 text-sm text-ice/70 hover:text-ice"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* SOBRE */}
            <li className="border-t border-border">
              <a href="/about" onClick={closeMobileMenu} className="block py-2.5 text-base">
                Sobre
              </a>
            </li>

            {/* CONTATO */}
            <li className="border-t border-border">
              <a href="#" onClick={closeMobileMenu} className="block py-2.5 text-base">
                Contato
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}