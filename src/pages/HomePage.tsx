import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import star from "../assets/images/free.png";
import { VideoShowcase } from "../components/main/ClipesSection";
import { InstitutionalSection } from "../components/main/InstitucionalSection";

// ─────────────────────────────────────────────
// Subcomponentes
// ─────────────────────────────────────────────

function Hero() {
  return (
    <div className="flex flex-col items-center gap-3 mb-8">
      <div className="flex items-center gap-2 m-auto">
        <img
          src={star}
          alt="Free"
          className="w-22 h-22 -mt-2 object-contain"
        />
        <h1 className="font-Caacupe-one font-bold text-[2.1rem] leading-tight tracking-tight">
          Transforme vídeos longos em
        </h1>
      </div>

      <span className="text-[2rem] text-ice-dim">
        Shorts que viralizam
      </span>
    </div>
  );
}

function UrlForm({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="flex w-[800px] m-auto items-center gap-2 bg-surface border border-border rounded-2xl p-2 mb-5 focus-within:border-accent transition-all">
      <input
        type="url"
        placeholder="https://youtube.com/watch?v=..."
        autoComplete="off"
        spellCheck={false}
        className="flex-1 min-w-0 bg-transparent px-4 py-3.5 text-sm text-ice outline-none placeholder:text-ice-dim"
      />

      <button
        type="button"
        onClick={onSubmit}
        className="shrink-0 px-5 py-3.5 rounded-xl bg-ice text-black font-grotesk font-bold text-sm hover:bg-accent transition-colors"
      >
        Criar Shorts
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// Página principal
// ─────────────────────────────────────────────

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (user?.id) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="max-w-[100vw] mx-auto px-6 pt-24 pb-28">
      <div className="text-center mb-43">
        <Hero />
        <UrlForm onSubmit={() => navigate("/login")} />
      </div>

      <div className="flex flex-col w-[100vw] m-auto items-center gap-40">
        <VideoShowcase />
        <InstitutionalSection />
      </div>
    </div>
  );
}