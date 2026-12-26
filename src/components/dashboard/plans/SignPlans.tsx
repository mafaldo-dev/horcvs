import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import { api } from '../../../lib/api'; // ajusta o path conforme seu projeto
import type { Plan } from '../../../types';
import freeIcon from '../../../assets/images/free.png';
import starterIcon from '../../../assets/images/starter.png';
import enterpriseIcon from '../../../assets/images/enterprise.png';


export const SignPlans = () => {
  const navigate = useNavigate();

  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedPlan, setExpandedPlan] = useState<string>('starter');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res: { plans: Plan[] } = await api.get('/billing/plans');
        setPlans(res.plans);
      } catch (err) {
        console.error('Erro ao buscar planos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

const PLAN_ICONS: Record<string, string> = {
  free: freeIcon,
  starter: starterIcon,
  enterprise: enterpriseIcon,
};

  const handlePlanExpand = (planId: string) => setExpandedPlan(planId);
  const handlePlanSelect = (planId: string) => setSelectedPlan(planId);

  if (loading) {
    return (
      <div className="w-full text-center text-ice/40 py-10 text-sm">
        Carregando planos...
      </div>
    );
  }

  return (
    <div className="w-full">

      {/* HEADER — sem mudança */}
      <div className="border-b border-white/10 pb-5">
        <div className="text-center px-4 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <Sparkles size={22} className="text-ice" />
            <h2 className="text-2xl sm:text-3xl font-bold text-ice tracking-tight">
              Escolha o plano ideal para você
            </h2>
            <Sparkles size={22} className="text-ice" />
          </div>
          <p className="text-sm sm:text-base text-ice/50 mt-2 leading-relaxed max-w-2xl mx-auto">
            Escolha o plano que melhor combina com a forma como você cria seus Shorts.
          </p>
        </div>
      </div>

      {/* PLANS */}
      <div className="pt-5">
        <div className="w-full flex flex-col md:flex-row gap-4">

          {plans.map((plan) => {
            const isExpanded = expandedPlan === plan.id;
            const isSelected = selectedPlan === plan.id;
            const isPopular = plan.popular;

            return (
              <div
                key={plan.id}
                onClick={() => handlePlanExpand(plan.id)}
                className={`
                  relative flex flex-col min-h-0 bg-white/[0.035] border
                  ${isPopular ? 'border-ice/30' : 'border-white/10'}
                  rounded-2xl p-4 cursor-pointer transition-all duration-500 ease-in-out
                  ${isExpanded
                    ? 'md:flex-[1.5] bg-white/[0.055] shadow-2xl shadow-black/40'
                    : 'md:flex-[1] hover:bg-white/[0.05] hover:border-ice/20'
                  }
                  ${isPopular && isExpanded ? 'ring-2 ring-ice/30 -translate-y-1 shadow-ice/10' : ''}
                  ${isSelected ? 'ring-2 ring-ice shadow-xl shadow-ice/10' : ''}
                `}
              >
                {isPopular && (
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-ice text-black text-[9px] font-bold px-3 py-1 rounded-full whitespace-nowrap z-10">
                    MAIS POPULAR
                  </div>
                )}

                {/* PLAN HEADER — icon agora é emoji direto, sem <img> */}
                <div className="flex items-center gap-3 mb-3">
                  <div className={`bg-white/3 rounded-xl flex-shrink-0 flex items-center justify-center transition-all duration-500 ${isExpanded ? 'w-12 h-12 text-2xl' : 'w-10 h-10 text-xl'}`}>
                    <img src={PLAN_ICONS[plan.icon]} alt={plan.name} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className={`font-bold text-ice transition-all duration-500 ${isExpanded ? 'text-xl' : 'text-lg'}`}>
                        {plan.name}
                      </h3>

                      {plan.badge && (
                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${isPopular ? 'bg-ice text-black' : 'bg-white/10 text-ice/60 border border-white/10'}`}>
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <p className={`text-ice/40 mt-1 leading-snug transition-all duration-500 ${isExpanded ? 'text-xs' : 'text-[11px]'}`}>
                      {plan.tagline}
                    </p>
                  </div>
                </div>

                {/* PRICE — já vem formatado do backend */}
                <div className="mb-3">
                  <span className={`font-bold text-ice transition-all duration-500 ${isExpanded ? 'text-2xl' : 'text-xl'}`}>
                    {plan.price_formatted}
                  </span>
                </div>

                {/* FEATURES — agora string simples, sem objeto de ícone */}
                <div className="flex-1 min-h-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-ice/30 mb-2">
                    O que está incluído
                  </p>

                  <ul className="space-y-1.5">
                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-2 leading-snug text-ice/70 ${isExpanded ? 'text-xs' : 'text-[11px]'}`}
                      >
                        <span className="text-ice/40 flex-shrink-0 mt-0.5">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* LOCKED FEATURES — antes "unavailable" */}
                {plan.locked_features.length > 0 && (
                  <div className="border-t border-white/10 pt-2.5 mt-3 mb-3">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-ice/25 mb-1.5">
                      Não incluído
                    </p>
                    <div className="space-y-1">
                      {plan.locked_features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-[10px] text-ice/25">
                          <span className="flex-shrink-0 text-sm">×</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlanSelect(plan.id);
                    navigate(`/checkout?type=subscription&plan=${plan.id}`);
                  }}
                  className={`
                    w-full py-2.5 rounded-xl text-xs font-semibold transition-all duration-300
                    flex items-center justify-center gap-2 flex-shrink-0
                    ${isPopular
                      ? 'bg-ice text-black hover:bg-ice/90 hover:scale-[1.01] shadow-lg shadow-ice/10'
                      : 'bg-white/10 text-ice hover:bg-white/15 hover:scale-[1.01]'
                    }
                  `}
                >
                  {plan.cta}
                  <ChevronRight size={15} />
                </button>

                {isSelected && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-ice text-black text-[9px] px-2.5 py-0.5 rounded-full">
                    Selecionado
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </div>

      {/* FOOTER — sem mudança */}
      <div className="border-t border-white/10 mt-5 pt-3">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-[10px] text-ice/30">
          <span>🔒 Pagamento seguro</span>
          <span>💳 Pagamento online</span>
          <span>🛡️ Ambiente protegido</span>
        </div>
        <p className="text-[9px] text-ice/20 mt-2 text-center">
          Ao contratar um plano, você concorda com nossos Termos de Serviço e Política de Privacidade.
        </p>
      </div>
    </div>
  );
};

export default SignPlans;