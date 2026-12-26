import logo from '../../assets/images/logo.ico'


export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border mt-16 bg-surface">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-7">
        <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] gap-8 mb-9 max-md:grid-cols-2">
          <div className="max-w-[260px] max-md:col-span-2 max-md:max-w-none max-md:mb-2.5">
            <div className="flex items-center gap-2 font-display font-bold text-base text-ice mb-2.5">
              <div className="w-full h-8 rounded-md flex items-center justify-start text-xs">
                <img className="w-32 h-32 object-contain" src={logo} alt="logo HORCVS CLIPES" />
                <h2 className="text-lg font-bold text-ice font-Lilita One -ml-6">HORCVS CLIPES</h2>
              </div>
            </div>
            <p className="text-ice-dim text-sm leading-relaxed">
              Transforme vídeos longos em shorts virais com IA.
            </p>
          </div>

          <FooterCol title="Produto" links={[
            { label: "Gerar Shorts", href: "/login" },
            { label: "Planos", href: "/configuracoes?tab=planos" },
            { label: "Dashboard", href: "/dashboard" },
            { label: "Produtos", href: "https://guimansystem.com.br" }
          ]} />
          <FooterCol title="Conta" links={[
            { label: "Entrar", href: "/login" },
            { label: "Criar conta", href: "/register" },
            { label: "Configurações", href: "/configuracoes" },
          ]} />
          <FooterCol title="Legal & Suporte" links={[
            { label: "Termos & Privacidade", href: "/legal" },
            { label: "suporte@gsshorts.com", href: "mailto:suporte@gsshorts.com" },
            { label: "Sobré", href: "/about"}
          ]} />
        </div>

        <div className="flex justify-between flex-wrap gap-2.5 pt-5 border-t border-border text-xs text-ice-dim font-mono">
          <span>© {year} HORCVS CLIPES. Todos os direitos reservados.</span>
          <span>Feito no Brasil 🇧🇷</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="font-mono text-[0.68rem] tracking-wider uppercase text-ice-dim mb-1">{title}</div>
      {links.map((l) => (
        <a key={l.href} href={l.href} className="text-ice-dim hover:text-ice text-sm transition">
          {l.label}
        </a>
      ))}
    </div>
  );
}
