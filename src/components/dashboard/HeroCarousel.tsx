import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Slide } from '../../types';
import car1 from '../../assets/images/dash1.jpg'
import vd1 from '../../assets/videos/dash1.mp4'
import vd2 from '../../assets/videos/dash2.mp4'


const SLIDES: Slide[] = [
  {
    title: 'Cortes que a IA escolhe pra você',
    description: 'Nosso modelo identifica os momentos com maior potencial de retenção e viralização automaticamente.',
    src: car1,
    type: 'image',
  },
  {
    title: 'Legendas prontas, sem esforço',
    description: 'Cada short sai legendado e formatado no padrão vertical, pronto pra publicar em segundos.',
    src: vd1,
    type: 'video',
  },
  {
    title: 'Do link ao short em minutos',
    description: 'Cole a URL do vídeo e acompanhe o processamento em tempo real, direto no seu painel.',
    src: vd2,
    type: 'video',
  },
];

const AUTOPLAY_MS = 6000;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const goTo = useCallback((i: number) => {
    setIndex((i + SLIDES.length) % SLIDES.length);
  }, []);

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Autoplay do carousel (troca de slide)
  useEffect(() => {
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [next]);

  // Sempre que o slide mudar, se for vídeo, garante que ele toca do início
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {
        // navegador pode bloquear play() antes de qualquer interação do usuário;
        // como está muted, na prática funciona na maioria dos browsers
      });
    }
  }, [index]);

  const slide = SLIDES[index];

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden">
      <div className="flex flex-col md:flex-row items-stretch">
        {/* Texto */}
        <div className="flex-1 p-8 md:p-10 flex flex-col justify-center min-h-[320px]">
          <span className="font-mono text-xs text-accent mb-3">
            {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>

          <h2 className="font-grotesk text-2xl md:text-3xl font-bold text-ice mb-3 leading-tight">
            {slide.title}
          </h2>

          <p className="text-ice-dim text-sm leading-relaxed max-w-sm">
            {slide.description}
          </p>

          <div className="flex items-center gap-4 mt-6">
            <div className="flex gap-1.5">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Ir para o slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-ice' : 'w-1.5 bg-border hover:bg-ice-dim'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                onClick={prev}
                aria-label="Slide anterior"
                className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-ice-dim hover:text-ice hover:border-ice-dim transition-all"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                aria-label="Próximo slide"
                className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-ice-dim hover:text-ice hover:border-ice-dim transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Mídia */}
        <div className="md:w-[45%] relative min-h-[220px] bg-black/20">
          {slide.type === 'video' ? (
            <video
              key={slide.src}
              ref={videoRef}
              src={slide.src}
              className="absolute inset-0 w-full h-full object-cover animate-in fade-in duration-500"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover animate-in fade-in duration-500"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-surface/40 md:to-transparent" />
        </div>
      </div>
    </div>
  );
}