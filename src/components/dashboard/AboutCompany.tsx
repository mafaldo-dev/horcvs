import type { Plan } from "../../types";
import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import {
  ArrowRight,
  Bot,
  Check,
  Clapperboard,
  Film,
  MessageSquareText,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";

import logo2 from "../../assets/images/logo.png";
import logo from "../../assets/images/logo.ico";
import format9x16 from "../../assets/images/format1.png";
import format1x1 from "../../assets/images/format2.png";
import format16x9 from "../../assets/images/format3.png";
import formatEdi from "../../assets/images/format4edicao.png";
import freeIcon from "../../assets/images/free.png";
import starterIcon from "../../assets/images/starter.png";
import enterpriseIcon from "../../assets/images/enterprise.png";



const PLAN_ICONS: Record<string, string> = {
  free: freeIcon,
  starter: starterIcon,
  enterprise: enterpriseIcon,
};

const formatItems = [
  {
    format: "9:16",
    title: "Vertical",
    image: format9x16,
  },
  {
    format: "1:1",
    title: "Quadrado",
    image: format1x1,
  },
  {
    format: "16:9",
    title: "Horizontal",
    image: format16x9,
  },
  {
    format: "edit",
    title: "Edição on-line",
    image: formatEdi,
  },
];

const infoCards = [
  {
    title: "Boas-vindas!",
    description:
      "Ao criar sua conta, você ganha 100 créditos grátis para começar a criar seus clipes!",
    icon: "🎁",
  },
  {
    title: "Seus créditos acabaram?",
    description:
      "Não se preocupe! Você pode adquirir novos créditos comprando pacotes ou assinando o plano Starter.",
    icon: "⚡",
  },
  {
    title: "Compre créditos",
    description:
      "Escolha um pacote com a quantidade de créditos que desejar e continue criando sem interrupções.",
    icon: "💎",
  },
  {
    title: "Plano Starter",
    description:
      "Assine o plano Starter e tenha créditos disponíveis para aproveitar ainda mais a plataforma.",
    icon: "🚀",
  },
  {
    title: "Crie sem complicação",
    description:
      "Transforme seus vídeos em clipes de forma simples e aproveite seus créditos como quiser.",
    icon: "🎬",
  },
];

export function About() {

  const [plans, setPlans] = useState<Plan[]>([]);
  const [formatStart, setFormatStart] = useState(0);

  const visibleFormats = [0, 1, 2].map(
    (offset) => formatItems[(formatStart + offset) % formatItems.length]
  );

  const showNextFormat = () => {
    setFormatStart((prev) => (prev + 1) % formatItems.length);
  };
  const showPrevFormat = () => {
    setFormatStart(
      (prev) => (prev - 1 + formatItems.length) % formatItems.length
    );
  };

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

  const features = [
    {
      icon: Bot,
      title: "Inteligência Artificial",
      description:
        "Analise seus vídeos utilizando recursos de inteligência artificial para encontrar momentos com potencial para se transformar em Shorts.",
    },
    {
      icon: Clapperboard,
      title: "Criação automática",
      description:
        "Transforme conteúdos longos em diversos vídeos curtos sem precisar realizar manualmente cada corte.",
    },
    {
      icon: Film,
      title: "Múltiplos formatos",
      description:
        "Crie conteúdos nos formatos 9:16, 1:1 e 16:9 para diferentes plataformas e necessidades.",
    },
    {
      icon: MessageSquareText,
      title: "Legendas personalizáveis",
      description:
        "Personalize fontes, cores, estilos e configurações das legendas para criar vídeos com a sua identidade.",
    },
    {
      icon: Zap,
      title: "Processamento simplificado",
      description:
        "Reduza o trabalho manual necessário para transformar um vídeo longo em diversos conteúdos menores.",
    },
    {
      icon: Sparkles,
      title: "Mais possibilidades",
      description:
        "Transforme um único conteúdo em vários novos vídeos e aumente suas possibilidades de publicação.",
    },
  ];

  return (
    <main className="min-h-screen bg-background text-ice">

      {/* HERO */}

      <section className="relative overflow-hidden border-b border-border">

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-[20%] w-[500px] h-[500px] rounded-full bg-ice/5 blur-[140px]" />
          <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full bg-ice/5 blur-[130px]" />
        </div>


        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">

          <div className="max-w-4xl mx-auto text-center">

            <div className="flex justify-center mb-8">

              <div className="w-44 h-44 rounded-3xl flex items-center justify-center p-3 shadow-2xl">

                <img
                  src={logo}
                  alt="HORCVS CLIPES"
                  className="w-full h-full object-contain"
                />

              </div>

            </div>


            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice/5 border border-ice/10 text-sm text-ice-dim mb-6">

              <Sparkles size={15} />

              Sobre a HORCVS CLIPES

            </span>


            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">

              Transforme vídeos longos em

              <span className="block text-ice-dim">
                Shorts de forma inteligente.
              </span>

            </h1>


            <p className="mt-7 text-base md:text-lg text-ice-dim leading-relaxed max-w-3xl mx-auto">

              A HORCVS CLIPES é uma plataforma criada para simplificar
              a produção de conteúdo em formato curto, utilizando
              inteligência artificial para ajudar você a encontrar,
              transformar e personalizar os melhores momentos dos
              seus vídeos.

            </p>


            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

              <a
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ice text-black font-semibold hover:bg-ice/90 transition-all"
              >
                Começar agora

                <ArrowRight size={18} />
              </a>


              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-border text-ice font-semibold hover:bg-white/10 transition-all"
              >
                <Play size={17} />

                Como funciona
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* INTRODUÇÃO */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          <div>

            <span className="text-sm font-semibold text-ice-dim uppercase tracking-wider">
              Nossa proposta
            </span>


            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Menos trabalho repetitivo.
              <span className="block text-ice-dim">
                Mais conteúdo.
              </span>
            </h2>

          </div>


          <div className="space-y-5 text-ice-dim leading-relaxed">

            <p>
              Sabemos que transformar vídeos longos em diversos
              Shorts pode ser um processo demorado. Encontrar os
              melhores momentos, realizar cortes, adaptar formatos,
              configurar legendas e preparar cada vídeo exige tempo.
            </p>


            <p>
              A HORCVS CLIPES foi criada para simplificar esse processo.
              Você fornece o conteúdo e a plataforma utiliza recursos
              de inteligência artificial para auxiliar na identificação
              dos melhores momentos.
            </p>


            <p>
              Depois disso, você pode personalizar seus Shorts e
              preparar os vídeos para utilização nas diferentes
              plataformas de conteúdo.
            </p>

          </div>

        </div>

      </section>

      {/* COMO FUNCIONA */}
      <section
        id="como-funciona"
        className="border-y border-border bg-surface/40"
      >

        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="text-center max-w-3xl mx-auto">

            <span className="text-sm font-semibold text-ice-dim uppercase tracking-wider">
              Como funciona
            </span>


            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Do vídeo longo para vários Shorts
            </h2>


            <p className="mt-4 text-ice-dim leading-relaxed">
              Um processo simples para transformar seu conteúdo
              existente em novas possibilidades de publicação.
            </p>

          </div>


          <div className="flex flex-wrap justify-center gap-4 mt-14">
            {infoCards.map((card, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col w-[300px] h-[180px] shrink-0 overflow-hidden rounded-2xl border border-border bg-surface2 p-3 transition-all duration-300 hover:border-purple-500/60 hover:-translate-y-1"
              >
                {/* Logo e ícone */}
                <div className="flex items-center justify-between mb-2">
                  <img
                    src={logo2}
                    alt="HORCVS Clipes"
                    className="w-9 h-9 object-contain"
                  />

                  <span className="text-2xl">{card.icon}</span>
                </div>

                {/* Conteúdo */}
                <h3 className="text-lg font-bold text-white leading-tight mb-2">
                  {card.title}
                </h3>

                <p className="text-[14px] leading-[1.4] text-gray-400">
                  {card.description}
                </p>

                {/* Detalhe visual */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-600 via-purple-400 to-transparent opacity-70" />
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* RECURSOS */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-sm font-semibold text-ice-dim uppercase tracking-wider">
            Recursos
          </span>


          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Tudo para criar seus Shorts
          </h2>


          <p className="mt-4 text-ice-dim">
            Ferramentas pensadas para tornar a criação de conteúdo
            mais simples e eficiente.
          </p>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">

          {features.map((feature) => {

            const Icon = feature.icon;


            return (
              <div
                key={feature.title}
                className="p-6 rounded-2xl bg-surface2 border border-border hover:border-ice/20 transition-all"
              >

                <div className="w-11 h-11 rounded-xl bg-ice/5 border border-ice/10 flex items-center justify-center">

                  <Icon
                    size={21}
                    className="text-ice"
                  />

                </div>


                <h3 className="text-lg font-semibold mt-5">
                  {feature.title}
                </h3>


                <p className="text-sm text-ice-dim leading-relaxed mt-2">
                  {feature.description}
                </p>

              </div>
            );

          })}

        </div>

      </section>

      {/* FORMATOS */}
      <section className="border-y border-border bg-surface/40">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="relative">
            <button
              onClick={showPrevFormat}
              className="absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-surface2 border border-border text-ice hover:bg-white/10 transition-all"
              aria-label="Formato anterior"
            >
              <span className="font-bold text-xl">{"<"}</span>
            </button>
            <button
              onClick={showNextFormat}
              className="absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-surface2 border border-border text-ice hover:bg-white/10 transition-all"
              aria-label="Próximo formato"
            >
              <span className="font-bold text-xl">{">"}</span>
            </button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleFormats.map((item) => (
                <div
                  key={item.format}
                  className="relative rounded-2xl bg-surface2 border border-border overflow-hidden h-72 transition-transform duration-300 ease-in-out hover:scale-105 hover:z-10 hover:shadow-2xl hover:shadow-black/40 hover:border-ice/20"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[400px] -mt-22 object-contain"
                  />
                  <div className="absolute bottom-0 h-14 left-0 right-0 bg-black/70 backdrop-blur-sm p-4 text-center">
                    <span className="text-xs font-bold text-ice-dim uppercase tracking-wide">
                      {item.format} - {item.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-sm font-semibold text-ice-dim uppercase tracking-wider">
            Planos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Escolha o que combina com você
          </h2>
          <p className="mt-4 text-ice-dim">
            Comece gratuitamente e evolua conforme sua necessidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">

          {plans.map((plan) => (

            <div
              key={plan.id}
              className={`
          relative p-7 rounded-2xl border
          ${plan.popular
                  ? "border-ice/30 bg-ice/5"
                  : "border-border bg-surface2"
                }
        `}
            >

              {plan.popular && (
                <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-ice text-black">
                  Recomendado
                </span>
              )}

              <div className="flex items-center gap-3">
                <img
                  src={PLAN_ICONS[plan.icon]}
                  alt={plan.name}
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-bold">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="text-[9px] font-bold uppercase tracking-wide bg-white/10 text-ice-dim border border-border px-2 py-0.5 rounded-full">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-ice-dim">
                    {plan.price_formatted}
                  </span>
                </div>
              </div>

              <p className="text-sm text-ice-dim leading-relaxed mt-4 min-h-[60px]">
                {plan.tagline}
              </p>

              <div className="h-px bg-border my-6" />

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-ice-dim"
                  >
                    <Check size={17} className="text-ice mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a href="/configuracoes/?activeTab=sign-plans"
                className={`
            mt-7 w-full flex items-center justify-center gap-2 py-3
            rounded-xl text-sm font-semibold transition-all
            ${plan.popular
                    ? "bg-ice text-black hover:bg-ice/90"
                    : "bg-white/5 text-ice border border-border hover:bg-white/10"
                  }
          `}
              >
                {plan.cta}
                <ArrowRight size={16} />
              </a>

            </div>

          ))}

        </div>

      </section>

      {/* CTA FINAL */}
      <section className="border-t border-border">

        <div className="max-w-5xl mx-auto px-6 py-24 text-center">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-ice/5 border border-ice/10 flex items-center justify-center">

            <Sparkles
              size={28}
              className="text-ice"
            />

          </div>


          <h2 className="text-3xl md:text-5xl font-bold mt-7">
            Seu conteúdo já existe.
          </h2>


          <p className="text-xl md:text-2xl text-ice-dim mt-3">
            Agora transforme ele em novas possibilidades.
          </p>


          <p className="max-w-2xl mx-auto text-sm md:text-base text-ice-dim leading-relaxed mt-6">
            Crie Shorts, personalize seus vídeos e aproveite melhor
            o conteúdo que você já produz com a HORCVS CLIPES.
          </p>


          <a
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 mt-9 px-7 py-3.5 rounded-xl bg-ice text-black font-semibold hover:bg-ice/90 transition-all"
          >
            Começar agora

            <ArrowRight size={18} />

          </a>

        </div>

      </section>
    </main>
  );
}


export default About;

