// components/VideoShowcase.jsx
import { useRef } from 'react';
import { Play, Clock, Eye } from 'lucide-react';
import vd1 from '../../assets/videos/pdv1.mp4'
import vd2 from '../../assets/videos/pdv2.mp4'
import vd3 from '../../assets/videos/pdv3.mp4'
import vd4 from '../../assets/videos/dash1.mp4'

// ─────────────────────────────────────────────
// Dados (extraídos do componente para facilitar manutenção)
// ─────────────────────────────────────────────
const VIDEOS = [
    {
        id: 1,
        title: "Como criar Shorts virais com IA",
        src: vd1,
        duration: "2:30",
        views: "1.2K",
        category: "Tutorial"
    },
    {
        id: 2,
        title: "Transforme vídeos longos em Clipes",
        src: vd2,
        duration: "3:15",
        views: "856",
        category: "Dicas"
    },
    {
        id: 3,
        title: "Legendagem automática com IA",
        src: vd3,
        duration: "1:45",
        views: "2.1K",
        category: "Recursos"
    },
    {
        id: 4,
        title: "Exporte seus Shorts em HD",
        src: vd4,
        duration: "2:10",
        views: "934",
        category: "Exportação"
    }
];

// Categorias derivadas dos próprios vídeos (nada hardcoded à parte)
const CATEGORIES = Array.from(new Set(VIDEOS.map((v) => v.category)));

// ─────────────────────────────────────────────
// Subcomponentes
// ─────────────────────────────────────────────

const VideoCard = ({ video }: any) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleMouseEnter = () => {
        videoRef.current?.play();
    };

    const handleMouseLeave = () => {
        const el = videoRef.current;
        if (!el) return;
        el.pause();
        el.currentTime = 0;
    };

    return (
        <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="w-[284px] h-[320px] group bg-white/5 rounded-xl overflow-hidden border border-ice/10 hover:border-ice/30 transition-all hover:shadow-xl hover:shadow-ice/5 flex flex-col"
        >
            {/* Vídeo com overlay */}
            <div className="relative w-full h-[180px] flex-shrink-0 bg-gradient-to-br from-ice/10 to-black/50 overflow-hidden">
                <video
                    ref={videoRef}
                    src={video.src}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="w-12 h-12 bg-accent/90 rounded-full flex items-center justify-center">
                        <Play size={24} className="text-black ml-1" />
                    </div>
                </div>

                <span className="absolute bottom-2 right-2 bg-black/80 text-ice text-xs px-2 py-1 rounded">
                    {video.duration}
                </span>

                <span className="absolute top-2 left-2 bg-accent/90 text-black text-xs px-2 py-1 rounded font-medium">
                    {video.category}
                </span>
            </div>

            {/* Info do vídeo */}
            <div className="flex-1 p-3 flex flex-col justify-between min-h-[140px]">
                <h3 className="text-ice text-sm font-medium line-clamp-2 group-hover:text-accent transition-colors leading-snug">
                    {video.title}
                </h3>

                <div className="flex items-center gap-3 mt-auto text-ice-dim text-xs pt-2 border-t border-ice/5">
                    <span className="flex items-center gap-1">
                        <Eye size={14} className="flex-shrink-0" />
                        {video.views}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock size={14} className="flex-shrink-0" />
                        {video.duration}
                    </span>
                </div>
            </div>
        </div>
    );
};

const AboutPanel = () => (
    <div className="lg:col-span-2 flex flex-col justify-center gap-5">
        <div>
            <p className="text-accent text-sm font-medium mb-2">Exemplos reais</p>
            <h2 className="text-ice text-3xl font-bold leading-tight">
                Cada thumbnail aqui <br />
                já virou um Short
            </h2>
        </div>

        <p className="text-ice-dim text-sm leading-relaxed max-w-sm">
            Passe o mouse em qualquer vídeo ao lado e veja o resultado rodando
            de verdade — sem thumbnail estática, sem enrolação. É exatamente
            o que sai depois que a IA corta, legenda e exporta pra você.
        </p>

        {/* Categorias derivadas dos próprios vídeos exibidos */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-ice/10">
            {CATEGORIES.map((category) => (
                <span
                    key={category}
                    className="text-ice-dim text-xs border border-ice/10 rounded-full px-3 py-1.5 hover:border-accent/40 hover:text-ice transition-colors"
                >
                    {category}
                </span>
            ))}
        </div>
    </div>
);

// ─────────────────────────────────────────────
// Componente principal
// ─────────────────────────────────────────────

export const VideoShowcase = () => {
    const previewVideos = VIDEOS.slice(0, 3);

    return (
        <section className="py-12 w-full">
            <div className="max-w-7xl m-auto">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Lado Esquerdo - Grid de Vídeos */}
                    <div className="lg:col-span-3">
                        <h2 className="text-ice text-2xl font-bold mb-6 lg:hidden">
                            Cada thumbnail aqui já virou um Short
                        </h2>

                        <div className="flex gap-4">
                            {previewVideos.map((video) => (
                                <VideoCard key={video.id} video={video} />
                            ))}
                        </div>
                    </div>

                    {/* Lado Direito - Resumo sobre os exemplos */}
                    <AboutPanel />
                </div>
            </div>
        </section>
    );
};