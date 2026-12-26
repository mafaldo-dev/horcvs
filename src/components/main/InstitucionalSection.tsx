import photo from '../../assets/images/placeholder.png'

// ─────────────────────────────────────────────
// Dados
// ─────────────────────────────────────────────
const HIGHLIGHTS = [
    { time: "00:04", label: "IA encontra o melhor corte" },
    { time: "00:11", label: "Legenda gerada automaticamente" },
    { time: "00:19", label: "Pronto para postar" },
];

const PILARES = [
    { label: "Inovação", description: "Sempre evoluindo" },
    { label: "Acessibilidade", description: "Para todos" },
    { label: "Qualidade", description: "Resultados incríveis" },
];

// ─────────────────────────────────────────────
// Subcomponentes
// ─────────────────────────────────────────────

const PhotoPanel = () => (
    <div className="relative order-2 lg:order-1">
        {/* Moldura estilo player de vídeo */}
        <div className="relative rounded-2xl overflow-hidden border border-ice/10 shadow-2xl shadow-accent/5 aspect-video">
            <img
                src={photo}
                alt="Bastidores da HORCVS CLIPES"
                className="w-full h-full object-cover"
            />

            {/* Indicador de gravação */}
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1.5">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-ice text-xs font-medium">REC</span>
            </div>

            {/* Legenda no estilo do que a IA gera automaticamente */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent pt-12 pb-4 px-5">
                <p className="text-ice text-sm italic text-center">
                    "toda gravação carrega uma história"
                </p>
            </div>
        </div>

        {/* Timeline de highlights detectados pela IA */}
        <div className="mt-5 relative h-px bg-ice/10">
            {HIGHLIGHTS.map((h, i) => (
                <span
                    key={h.time}
                    className="absolute -top-[3px] w-2 h-2 bg-accent rounded-full"
                    style={{ left: `${(i / (HIGHLIGHTS.length - 1)) * 100}%` }}
                />
            ))}
        </div>
        <div className="flex justify-between mt-3">
            {HIGHLIGHTS.map((h) => (
                <div key={h.time} className={h.time === "00:19" ? "text-right" : "text-left"}>
                    <span className="text-accent text-[11px] font-medium block">{h.time}</span>
                    <span className="text-ice-dim text-[11px] leading-tight">{h.label}</span>
                </div>
            ))}
        </div>
    </div>
);

const AboutText = () => (
    <div className="order-1 lg:order-2 space-y-6">
        <p className="text-accent text-sm font-medium">Sobre a HORCVS CLIPES</p>

        <h2 className="text-ice text-3xl lg:text-4xl font-bold leading-tight">
            Toda gravação carrega <br />
            uma história para contar
        </h2>

        <div className="space-y-4 text-ice-dim text-sm leading-relaxed max-w-md">
            <p>
                A <strong className="text-ice">HORCVS CLIPES</strong> nasceu com um propósito claro:
                democratizar a criação de conteúdo para redes sociais, tornando o processo
                acessível, rápido e inteligente.
            </p>

            <p>
                Nossa plataforma utiliza inteligência artificial para transformar vídeos longos
                em Shorts otimizados, identificando automaticamente os melhores trechos, gerando
                legendas precisas e preparando o conteúdo para viralizar.
            </p>

            <p>
                Acreditamos que <strong className="text-ice">qualquer pessoa</strong> pode criar
                conteúdo de qualidade com as ferramentas certas. Por isso, desenvolvemos uma
                solução completa que combina tecnologia de ponta com simplicidade de uso.
            </p>
        </div>

        {/* Pilares apresentados como lista editorial, não cards repetidos */}
        <div className="flex flex-wrap gap-x-8 gap-y-4 pt-5 border-t border-ice/10">
            {PILARES.map((pilar, i) => (
                <div
                    key={pilar.label}
                    className={i > 0 ? "pl-8 border-l border-ice/10" : ""}
                >
                    <span className="text-ice text-sm font-medium block">
                        {pilar.label}
                    </span>
                    <span className="text-ice-dim text-xs">
                        {pilar.description}
                    </span>
                </div>
            ))}
        </div>
    </div>
);

// ─────────────────────────────────────────────
// Componente principal
// ─────────────────────────────────────────────

export const InstitutionalSection = () => {
    return (
        <section className="py-16 px-4 bg-gradient-to-b from-black to-black/95">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <PhotoPanel />
                    <AboutText />
                </div>
            </div>
        </section>
    );
};