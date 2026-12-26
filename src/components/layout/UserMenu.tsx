import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import  profile  from '../../assets/images/profile.png'
import  wallet  from '../../assets/images/wallet.png'
import  free  from '../../assets/images/free.png'
import  starter  from '../../assets/images/starter.png'
import  enterprise  from '../../assets/images/enterprise.png'
import  home  from '../../assets/images/home.png'
import  config  from '../../assets/images/config.png'
import  exit  from '../../assets/images/exit.png'
import dollar from '../../assets/images/dollar.png'


export const PLAN_IMAGES = {
  free: free,
  starter: starter,
  enterprise: enterprise,
} as const;

export function UserMenu() {
  const { user, logout } = useAuth();

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("click", onClickOutside);

    return () => {
      document.removeEventListener("click", onClickOutside);
    };
  }, []);

  if (!user) {
    return (
      <div className="flex items-center gap-2.5">
        <Link
          to="/login"
          className="text-sm text-ice-dim hover:text-black hover:bg-ice-dim px-4 py-2 rounded-lg transition"
        >
          Entrar
        </Link>

        <Link
          to="/register"
          className="text-sm text-black font-bold font-grotesk text-background bg-ice hover:bg-accent px-4 py-2 rounded-lg transition"
        >
          Criar conta
        </Link>
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 text-sm text-ice-dim bg-surface border border-border rounded-full px-3 py-1.5 hover:border-ice-dim transition"
      >
        <img className="w-5 h-5" src={profile} alt="icone profile" /> {user.username || "Minha conta"}

        <span className="flex items-center gap-2 font-mono text-xs text-ice bg-surface2 border border-border rounded-full px-2.5 py-0.5 ml-1.5">
          <img className="w-4 h-4" src={dollar} alt="icone wallet" /> {user.credits_balance} cr
        </span>

        <span className="flex items-center font-mono text-[0.72rem] text-gold border border-gold/30 bg-gold/10 rounded-full px-2.5 py-0.5 ml-1.5">
         <img className="w-3 h-3" src={PLAN_IMAGES[user.plan]} alt={`Plano ${user.plan}`} /> {user.plan || "Não Possui plano ativo"}
        </span>

        <span className="text-ice-dim text-xs ml-1">
          ▾
        </span>
      </button>

      {open && (
        <div className="absolute  right-0 top-[calc(100%+8px)] min-w-[190px] bg-surface2 border border-border rounded-xl overflow-hidden shadow-2xl z-50">
          <Link
            to="/dashboard"
            className="flex gap-2 items-center px-4 py-2.5 text-sm hover:bg-surface transition"
            onClick={() => setOpen(false)}
          >
            <img className="w-4 h-4" src={home} alt="Icone Home" /> Dashboard
          </Link>

          <Link
            to="/configuracoes/?activeTab=general"
            className="flex gap-2 items-center px-4 py-2.5 text-sm hover:bg-surface transition"
            onClick={() => setOpen(false)}
          >
            <img className="w-4 h-4" src={config} alt="Icone config" /> Configurações
          </Link>
           <Link
             to="/configuracoes/?activeTab=sign-plans"
            className="flex gap-2 items-center px-4 py-2.5 text-sm hover:bg-surface transition"
            onClick={() => setOpen(false)}
          >
            <img className="w-4 h-4" src={wallet} alt="Icone wallet" /> Assinaturas
          </Link>
          <Link
             to="/configuracoes/?activeTab=purchases"
            className="flex gap-2 items-center px-4 py-2.5 text-sm hover:bg-surface transition"
            onClick={() => setOpen(false)}
          >
            <img className="w-4 h-4" src={dollar} alt="Icone coin" /> Creditos
          </Link>
          <Link
            to="/configuracoes/?activeTab=profile"
            className="flex gap-2 items-center px-4 py-2.5 text-sm hover:bg-surface transition"
            onClick={() => setOpen(false)}
          >
            <img className="w-4 h-4" src={profile} alt="Icone profile" /> Conta
          </Link>

          <div className="h-px bg-border my-1" />

          <button
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="flex gap-2 items-center w-full text-left px-4 py-2.5 text-sm text-danger hover:bg-danger/10 transition"
          >
            <img className="w-4 h-4" src={exit} alt="Icone exit" /> Sair
          </button>
        </div>
      )}
    </div>
  );
}

