import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Check,
  ChevronRight,
  CreditCard,
  DollarSign,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';

import dollarIcon from '../../../assets/images/dollar.png';
import botIcon from '../../../assets/images/bot.png';

export default function Purchases() {
  const navigate = useNavigate();

  const [selectedCredits, setSelectedCredits] = useState<number>(100);

  const creditPackages = [
    { credits: 100, price: 'R$ 79,89' },
    { credits: 110, price: 'R$ 87,88' },
    { credits: 120, price: 'R$ 95,87' },
    { credits: 150, price: 'R$ 119,84' },
    { credits: 200, price: 'R$ 159,78' },
  ];

  const selectedPackage = creditPackages.find(
    (item) => item.credits === selectedCredits
  );

  const handleBuyCredits = () => {
    console.log(selectedCredits)
    navigate(`/checkout?type=purchases&credits=${selectedCredits}`);
  };

  const handleRemoveWatermark = () => {
    navigate('/checkout?type=watermark');
  };

  return (
    <div className="w-full space-y-8">
      {/* HEADER */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Sparkles size={24} className="text-ice" />
          <h1 className="text-2xl sm:text-3xl font-bold text-ice">
            Compras e benefícios
          </h1>
          <Sparkles size={24} className="text-ice" />
        </div>

        <p className="text-sm sm:text-base text-ice/50 leading-relaxed">
          Adicione créditos à sua conta ou remova a marca d’água dos seus
          Shorts.
        </p>
      </div>

      {/* MAIN CARDS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
        {/* CRÉDITOS */}
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-7">
          {/* Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-ice/5 blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="relative flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
              <img src={dollarIcon} alt="Créditos" className="w-7 h-7 object-contain" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-ice">Créditos Avulsos</h2>
              <p className="text-sm text-ice/40 mt-1 leading-relaxed">
                Compre créditos adicionais quando precisar de mais gerações.
              </p>
            </div>
          </div>

          {/* Info */}
          <div className="rounded-xl border border-white/10 bg-black/20 p-4 mb-5">
            <div className="flex items-center gap-3">
              <Wallet size={18} className="text-ice" />

              <div>
                <p className="text-xs uppercase tracking-wider text-ice/30 font-semibold">
                  Como funciona
                </p>
                <p className="text-sm text-ice/60 mt-1">
                  Escolha a quantidade de créditos que deseja adicionar à
                  sua conta.
                </p>
              </div>
            </div>
          </div>

          {/* Packages */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-ice/40">
                Escolha seus créditos
              </span>
              <span className="text-[10px] text-ice/25">Mínimo de 100</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {creditPackages.map((item) => {
                const isSelected = selectedCredits === item.credits;

                return (
                  <button
                    key={item.credits}
                    type="button"
                    onClick={() => setSelectedCredits(item.credits)}
                    className={`relative rounded-xl border p-3 text-left transition-all duration-300 ${
                      isSelected
                        ? 'border-ice/60 bg-ice/10 ring-1 ring-ice/30'
                        : 'border-white/10 bg-white/[0.025] hover:bg-white/[0.05] hover:border-white/20'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-ice flex items-center justify-center">
                        <Check size={10} className="text-black" />
                      </div>
                    )}

                    <p className="text-lg font-bold text-ice">{item.credits}</p>
                    <p className="text-[10px] text-ice/30 uppercase tracking-wider">
                      créditos
                    </p>
                    <p className="text-sm font-semibold text-ice/70 mt-2">
                      {item.price}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected package */}
          {selectedPackage && (
            <div className="flex items-center justify-between mt-5 pt-5 border-t border-white/10">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-ice/30">
                  Compra selecionada
                </p>
                <p className="text-sm font-semibold text-ice mt-1">
                  {selectedPackage.credits} créditos
                </p>
              </div>

              <p className="text-lg font-bold text-ice">
                {selectedPackage.price}
              </p>
            </div>
          )}

          {/* Buy button */}
          <button
            type="button"
            onClick={handleBuyCredits}
            className="w-full mt-5 py-3 rounded-xl bg-ice text-black text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:bg-ice/90 hover:scale-[1.01] shadow-lg shadow-ice/10"
          >
            <CreditCard size={17} />
            Comprar créditos
            <ChevronRight size={17} />
          </button>
        </section>

        {/* MARCA D'ÁGUA */}
        <section className="relative overflow-hidden rounded-2xl border border-ice/20 bg-ice/[0.025] p-6 sm:p-7 ring-1 ring-ice/5">
          {/* Recommended badge */}
          <div className="absolute top-5 right-5 bg-ice text-black text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Plano Free
          </div>

          {/* Header */}
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
              <img src={botIcon} alt="Marca d'água" className="w-7 h-7 object-contain" />
            </div>

            <div className="pr-24">
              <h2 className="text-xl font-bold text-ice">Remover marca d’água</h2>
              <p className="text-sm text-ice/40 mt-1 leading-relaxed">
                Remova exclusivamente a marca d’água HORCVS CLIPES dos seus
                vídeos.
              </p>
            </div>
          </div>

          {/* Price */}
          <div className="rounded-xl border border-ice/10 bg-black/20 p-5 mb-5">
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-ice">R$ 38,90</span>
              <span className="text-sm text-ice/35 pb-1">/mês</span>
            </div>

            <p className="text-xs text-ice/30 mt-2">
              Cobrança recorrente enquanto o benefício estiver ativo.
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-ice/30">
              O que você recebe
            </p>

            <div className="space-y-2.5">
              {[
                'Remoção da marca d’água HORCVS CLIPES',
                'Aplicada automaticamente nas novas gerações',
                'Mantém todos os recursos do plano Free',
                'Sem necessidade de editar o vídeo manualmente',
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-ice/10 flex items-center justify-center flex-shrink-0">
                    <Check size={12} className="text-ice" />
                  </div>

                  <span className="text-sm text-ice/60 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Important limitation */}
          <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.025] p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck size={18} className="text-ice/50 flex-shrink-0 mt-0.5" />

              <p className="text-xs text-ice/40 leading-relaxed">
                A remoção da marca d’água é um benefício adicional e não
                transforma sua conta no plano Starter. Recursos exclusivos
                do Starter continuam indisponíveis.
              </p>
            </div>
          </div>

          {/* CTA */}
          <button
            type="button"
            onClick={handleRemoveWatermark}
            className="w-full mt-5 py-3 rounded-xl bg-white/10 hover:bg-ice hover:text-black text-ice text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 border border-white/10"
          >
            Ativar remoção da marca d’água
            <ChevronRight size={17} />
          </button>
        </section>
      </div>

      {/* SECURITY */}
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-2">
        <div className="flex items-center gap-2 text-xs text-ice/30">
          <ShieldCheck size={15} />
          Pagamento seguro
        </div>

        <div className="flex items-center gap-2 text-xs text-ice/30">
          <CreditCard size={15} />
          Pagamento online
        </div>

        <div className="flex items-center gap-2 text-xs text-ice/30">
          <DollarSign size={15} />
          Preços transparentes
        </div>
      </div>
    </div>
  );
}