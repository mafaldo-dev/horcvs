import { useRef, useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Star,
  Compass,
  Droplets,
  Coins,
  ShieldCheck,
} from 'lucide-react';

import freeIcon from '../../assets/images/free.png';
import starterIcon from '../../assets/images/starter.png';
import enterpriseIcon from '../../assets/images/enterprise.png';
import dollarIcon from '../../assets/images/dollar.png';

import { api } from '../../lib/api'; // ajusta o path conforme seu projeto
import type { Plan } from '../../types';



// Ícones locais por plano — API não manda imagem, só emoji, então mantemos o mapeamento aqui
const PLAN_ICONS: Record<string, string> = {
  free: freeIcon,
  starter: starterIcon,
  enterprise: enterpriseIcon,
};

const StartYourJourneyHere = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const [plans, setPlans] = useState<Plan[]>([]);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res: { plans: Plan[] } = await api.get('/billing/plans');
        setPlans(res.plans);
      } catch (err) {
        console.error('Erro ao buscar planos:', err);
      }
    };

    fetchPlans();
  }, []);

  const getPlan = (id: string) => plans.find((p) => p.id === id);

  const slides = [
    {
      id: 'plans',
      title: 'Planos e Benefícios',
      content: <PlansCard plans={plans} getPlan={getPlan} />,
    },
    {
      id: 'demo',
      title: 'Como funciona a plataforma',
      content: <DemoCard />,
    },
    {
      id: 'upgrade',
      title: 'Leve seu conteúdo ao próximo nível',
      content: <UpgradeCard starterPlan={getPlan('starter')} />,
    },
    {
      id: 'extras',
      title: 'Recursos e compras avulsas',
      content: <ExtrasCard />,
    },
  ];

  const totalSlides = slides.length;

  const goToSlide = (index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const nextSlide = () => goToSlide((currentSlide + 1) % totalSlides);
  const prevSlide = () => goToSlide((currentSlide - 1 + totalSlides) % totalSlides);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  const getSlidePosition = (index: number) => {
    let position = index - currentSlide;
    if (position > totalSlides / 3) position -= totalSlides;
    if (position < -totalSlides / 3) position += totalSlides;
    return position;
  };

  return (
    <div className="mt-8">
      {/* Header — sem mudança */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Compass size={28} className="text-ice" />
            Comece por aqui
          </h2>
          <p className="text-sm text-ice/70 mt-1">
            Descubra tudo que você pode fazer com nossa plataforma
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? 'w-8 bg-ice' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Carousel — sem mudança na mecânica */}
      <div
        className="relative overflow-hidden rounded-2xl"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative flex items-center justify-center min-h-[500px] px-4 md:px-12">
          {slides.map((slide, idx) => {
            const position = getSlidePosition(idx);
            const isActive = position === 0;

            let translateX = 0;
            let scale = 1;
            let blur = 0;
            let opacity = 1;
            let zIndex = 10;

            if (position === -1) {
              translateX = -30; scale = 0.85; blur = 4; opacity = 0.5; zIndex = 5;
            } else if (position === 1) {
              translateX = 30; scale = 0.85; blur = 4; opacity = 0.5; zIndex = 5;
            } else if (position === -2) {
              translateX = -55; scale = 0.7; blur = 8; opacity = 0; zIndex = 1;
            } else if (position === 2) {
              translateX = 55; scale = 0.7; blur = 8; opacity = 0; zIndex = 1;
            }

            return (
              <div
                key={slide.id}
                className={`absolute transition-all duration-500 ease-in-out ${isActive ? 'relative' : 'absolute'}`}
                style={{
                  transform: `translateX(${translateX}%) scale(${scale})`,
                  filter: `blur(${blur}px)`,
                  opacity: opacity,
                  zIndex: zIndex,
                  width: isActive ? '100%' : '70%',
                  maxWidth: '900px',
                  pointerEvents: isActive ? 'auto' : 'none',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <div className={`bg-black/80 backdrop-blur-sm rounded-2xl border border-white/10 shadow-2xl overflow-hidden ${isActive ? 'ring-2 ring-ice/30' : ''}`}>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-ice mb-4">
                      {slide.title}
                    </h3>
                    {slide.content}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-black/90 backdrop-blur-sm p-2.5 rounded-full shadow-xl border border-white/10 transition-all hover:scale-110 z-20"
          aria-label="Slide anterior"
        >
          <ChevronLeft size={22} className="text-ice" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-black/90 backdrop-blur-sm p-2.5 rounded-full shadow-xl border border-white/10 transition-all hover:scale-110 z-20"
          aria-label="Próximo slide"
        >
          <ChevronRight size={22} className="text-ice" />
        </button>

        <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm text-ice/80 text-xs px-3 py-1.5 rounded-full border border-white/10 z-20">
          {currentSlide + 1} / {slides.length}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// CARD 1 — PLANOS E BENEFÍCIOS (agora recebe plans via prop)
// ============================================================

const PlansCard = ({ getPlan }: { plans: Plan[]; getPlan: (id: string) => Plan | undefined }) => {
  const freePlan = getPlan('free');
  const starterPlan = getPlan('starter');
  const enterprisePlan = getPlan('enterprise');

  if (!freePlan || !starterPlan || !enterprisePlan) {
    return (
      <div className="text-center text-ice/40 text-sm py-10">
        Carregando planos...
      </div>
    );
  }

  const mainPlans = [freePlan, starterPlan];

  return (
    <div className="space-y-4">

      {/* FREE + STARTER — agora gerado dinamicamente a partir do array */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mainPlans.map((plan, idx) => {
          const nextPlan = mainPlans[idx + 1];

          return (
            <div key={plan.id} className="bg-white/5 border border-white/10 p-5 rounded-xl">

              <div className="flex items-center gap-3 mb-4">
                <img src={PLAN_ICONS[plan.icon]} alt={plan.name} className="w-10 h-10 object-contain" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-ice text-black text-xs font-bold px-3 py-1 rounded-full">
                      {plan.badge}
                    </span>
                    <span className="text-sm text-ice/70">
                      {idx === 0 ? `Plano ${plan.name}` : plan.price_formatted}
                    </span>
                  </div>
                  <p className="text-xs text-ice/40 mt-1">{plan.tagline}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg p-3 mb-4">
                <img src={dollarIcon} alt="Créditos" className="w-8 h-8 object-contain" />
                <div>
                  <p className="text-sm font-semibold text-ice">
                    {plan.credits} créditos mensais
                  </p>
                  <p className="text-xs text-ice/50">
                    {idx === 0
                      ? 'Renovados todos os meses e não acumulativos'
                      : 'Renovados todos os meses mediante renovação da assinatura • Cumulativos'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2">
                    <span className="text-sm flex-shrink-0">✓</span>
                    <span className="text-xs text-ice/75">{feature}</span>
                  </div>
                ))}
              </div>

              {plan.locked_features.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                  {plan.locked_features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 opacity-40">
                      <span className="text-sm">🔒</span>
                      <span className="text-xs text-ice/60">{feature}</span>
                      {nextPlan && (
                        <span className="ml-auto text-[9px] font-bold uppercase tracking-wide border border-white/10 px-2 py-1 rounded-full">
                          {nextPlan.name}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* ENTERPRISE — igual ao que já estava */}
      <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <img src={PLAN_ICONS.enterprise} alt="Enterprise" className="w-10 h-10 object-contain" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-ice">{enterprisePlan.name}</span>
              <span className="text-sm text-ice/50">{enterprisePlan.price_formatted}</span>
            </div>
            <p className="text-xs text-ice/40 mt-1">{enterprisePlan.pitch}</p>
          </div>
          <button className="bg-ice cursor-pointer text-black hover:bg-ice/90 text-sm px-4 py-1.5 rounded-lg transition font-medium">
            {enterprisePlan.cta}
          </button>
        </div>
      </div>

    </div>
  );
};

// ============================================================
// CARD 2 — COMO FUNCIONA (sem mudança, não usa dado de plano)
// ============================================================

const DemoCard = () => {
  const steps = [
    { number: '1', title: 'Escolha a fonte', desc: 'Cole uma URL de vídeo ou, no Starter, envie seu próprio vídeo.' },
    { number: '2', title: 'Analise o conteúdo', desc: 'A plataforma processa o vídeo e identifica os melhores momentos.' },
    { number: '3', title: 'Gere seus Shorts', desc: 'A inteligência artificial transforma os melhores trechos em Shorts.' },
    { number: '4', title: 'Personalize', desc: 'Configure formato, legendas, fontes, cores e estilos disponíveis.' },
    { number: '5', title: 'Exporte', desc: 'Gere o vídeo final e baixe seu Short pronto para publicar.' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="relative bg-black/50 rounded-xl overflow-hidden aspect-video flex items-center justify-center group cursor-pointer border border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
        <div className="text-center text-ice z-10">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform border border-white/20">
            <Play size={32} className="fill-ice ml-1 text-ice" />
          </div>
          <p className="text-sm font-medium">Assista ao demo</p>
          <p className="text-xs text-ice/50 mt-1">Demonstração da plataforma</p>
        </div>
        <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-lg text-ice/80 text-xs border border-white/10">
          🎬 Demo da plataforma
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-ice mb-3 flex items-center gap-2">
          <span className="text-xl">📝</span>
          Como funciona
        </h4>
        <div className="space-y-3">
          {steps.map((step) => (
            <div key={step.number} className="flex items-start gap-3">
              <div className="w-7 h-7 bg-ice text-black rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                {step.number}
              </div>
              <div>
                <p className="text-sm font-medium text-ice">{step.title}</p>
                <p className="text-xs text-ice/50">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// CARD 3 — UPGRADE (agora recebe o plano starter via prop)
// ============================================================

const UpgradeCard = ({ starterPlan }: { starterPlan: Plan | undefined }) => {
  if (!starterPlan) {
    return (
      <div className="text-center text-ice/40 text-sm py-10">
        Carregando plano...
      </div>
    );
  }

  return (
    <div>
      <div className="bg-gradient-to-br from-white/10 via-white/5 to-black/50 rounded-xl p-6 md:p-8 text-ice border border-white/10">
        <div className="flex flex-col lg:flex-row items-start gap-6">
          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-2">
              <img src={PLAN_ICONS.starter} alt="Starter Plan" className="w-8 h-8 object-contain" />
              <span className="bg-ice/10 text-ice text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
                PLANO {starterPlan.name.toUpperCase()}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-ice">
              Crie mais. Tenha mais liberdade.
              <br />
              <span className="text-ice underline decoration-ice/30">
                Vá de {starterPlan.name}
              </span>
            </h3>

            <p className="text-ice/60 max-w-md">{starterPlan.pitch}</p>

            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-ice">
                {starterPlan.price_formatted.split('/')[0]}
              </span>
              <span className="text-ice/50">/mês</span>
            </div>

            <button className="bg-ice cursor-pointer text-black px-8 py-3 rounded-xl font-bold hover:bg-ice/90 transition-transform hover:scale-105 shadow-2xl flex items-center gap-2">
              <Star size={18} className="fill-black" />
              Conhecer o {starterPlan.name}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
            <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/5">
              <img className="w-4 h-4 object-contain" src={dollarIcon} alt="Créditos" />
              <span className="text-sm text-ice/80">{starterPlan.credits} cr/mês</span>
            </div>

            {starterPlan.features.slice(0, 5).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/5">
                <span className="text-sm">✓</span>
                <span className="text-sm text-ice/80">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-ice/40">
            Créditos renovados mensalmente • Cumulativos
          </p>
          <div className="flex items-center gap-1 text-xs text-ice/40">
            <span>🔒</span>
            Pagamento seguro
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// CARD 4 — RECURSOS E COMPRAS AVULSAS (sem mudança — créditos avulsos não são "planos")
// ============================================================

const ExtrasCard = () => {
  const creditPrice = 79.89;
  const pricePerCredit = creditPrice / 100;
  const creditOptions = [100, 110, 120, 130, 140, 150, 200, 300, 500];

  const formatPrice = (credits: number) =>
    (credits * pricePerCredit).toFixed(2).replace('.', ',');

  return (
    <div className="space-y-4">

      {/* ======================================================
          REMOÇÃO DA MARCA D'ÁGUA
          ====================================================== */}

      <div className="bg-white/5 border border-white/10 rounded-xl p-5">

        <div className="flex flex-col md:flex-row md:items-center gap-4">

          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">

            <Droplets
              size={24}
              className="text-ice"
            />

          </div>


          <div className="flex-1">

            <div className="flex items-center gap-2 mb-1">

              <h4 className="font-semibold text-ice">
                Remova a marca d’água
              </h4>

              <span className="text-[9px] font-bold uppercase tracking-wide bg-ice/10 border border-white/10 text-ice px-2 py-1 rounded-full">
                Opcional
              </span>

            </div>

            <p className="text-xs text-ice/50 max-w-xl">

              Não quer contratar o plano Starter? Você pode remover
              a marca d’água HORCVS CLIPES através de uma assinatura
              adicional.

            </p>

          </div>


          <div className="text-left md:text-right flex-shrink-0">

            <p className="text-2xl font-bold text-ice">
              R$ 38,90
            </p>

            <p className="text-xs text-ice/40">
              por mês
            </p>

          </div>

        </div>


        <div className="mt-4 pt-4 border-t border-white/10 flex items-start gap-2">

          <ShieldCheck
            size={15}
            className="text-ice/50 flex-shrink-0 mt-0.5"
          />

          <span className="text-xs text-ice/40">
            Recurso adicional para usuários que desejam continuar
            no plano atual sem a marca d’água.
          </span>

        </div>

      </div>


      {/* ======================================================
          CRÉDITOS AVULSOS
          ====================================================== */}

      <div className="bg-white/5 border border-white/10 rounded-xl p-5">

        <div className="flex items-start gap-3 mb-5">

          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">

            <img
              src={dollarIcon}
              alt="Créditos"
              className="w-8 h-8 object-contain"
            />

          </div>


          <div>

            <h4 className="font-semibold text-ice">
              Compre créditos avulsos
            </h4>

            <p className="text-xs text-ice/50 mt-1">
              Precisou de mais créditos? Compre créditos adicionais
              sem precisar alterar seu plano.
            </p>

          </div>

        </div>


        {/* Regra */}
        <div className="bg-black/20 border border-white/10 rounded-lg p-3 mb-4">

          <div className="flex items-center gap-2">

            <Coins
              size={17}
              className="text-ice flex-shrink-0"
            />

            <p className="text-xs text-ice/70">

              A partir de{' '}

              <strong className="text-ice">
                100 créditos
              </strong>

              , em incrementos de{' '}

              <strong className="text-ice">
                10 créditos
              </strong>

              .

            </p>

          </div>


          <p className="text-[11px] text-ice/40 mt-2">

            Você pode comprar 100, 110, 120, 130, 140...
            A quantidade deve sempre ser um múltiplo de 10 a partir
            de 100 créditos.

          </p>

        </div>


        {/* Opções */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">

          {creditOptions.map((credits) => (

            <div
              key={credits}
              className="bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition"
            >

              <div className="flex items-center gap-2 mb-1">

                <img
                  src={dollarIcon}
                  alt=""
                  className="w-5 h-5 object-contain"
                />

                <span className="text-sm font-semibold text-ice">
                  {credits}
                </span>

              </div>


              <p className="text-xs text-ice/50">
                créditos
              </p>


              <p className="text-sm font-bold text-ice mt-2">
                R$ {formatPrice(credits)}
              </p>

            </div>

          ))}

        </div>


        {/* Informação de preço */}
        <div className="mt-4 pt-4 border-t border-white/10">

          <p className="text-[11px] text-ice/40">

            Valor calculado proporcionalmente ao preço-base de
            <strong className="text-ice/60">
              {' '}100 créditos por R$ 79,89.
            </strong>

          </p>

        </div>

      </div>

    </div>
  );
};


export default StartYourJourneyHere;