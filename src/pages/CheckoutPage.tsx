import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  CreditCard,
  Lock,
  QrCode,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';

import freeIcon from '../assets/images/free.png';
import starterIcon from '../assets/images/starter.png';
import enterpriseIcon from '../assets/images/enterprise.png';
import dollarIcon from '../assets/images/dollar.png';
import botIcon from '../assets/images/bot.png';
import type { ProductData, PaymentMethod, CheckoutType } from '../types';

const plans: Record<string, ProductData> = {
  free: {
    type: 'subscription',
    id: 'free',
    name: 'Plano Free',
    description: 'Comece a criar seus primeiros Shorts gratuitamente.',
    price: 0,
    formattedPrice: 'R$ 0,00',
    period: '/mês',
    icon: freeIcon,
    iconAlt: 'Plano Free',
    features: [
      '100 créditos por mês',
      'Geração automática de Shorts com IA',
      'Criação através de URL',
      'Formatos 9:16, 1:1 e 16:9',
      'Exportação de até 720p',
      'Marca d’água HORCVS CLIPES',
    ],
    recurring: true,
  },
  starter: {
    type: 'subscription',
    id: 'starter',
    name: 'Plano Starter',
    description: 'Mais liberdade para criar e transformar seus vídeos.',
    price: 169.8,
    formattedPrice: 'R$ 169,80',
    period: '/mês',
    icon: starterIcon,
    iconAlt: 'Plano Starter',
    features: [
      '1.200 créditos por mês',
      'Geração automática de Shorts com IA',
      'Criação através de URL',
      'Upload direto de vídeos',
      'IA para vídeos enviados',
      'Formatos 9:16, 1:1 e 16:9',
      'Qualidade de exportação superior',
      'Sem marca d’água',
      'Personalização de legendas',
      'Fontes, cores e estilos personalizados',
      'Edição e personalização dos Shorts',
    ],
    recurring: true,
  },
  enterprise: {
    type: 'subscription',
    id: 'enterprise',
    name: 'Plano Enterprise',
    description: 'Soluções personalizadas para empresas e operações maiores.',
    price: 0,
    formattedPrice: 'Sob consulta',
    period: '',
    icon: enterpriseIcon,
    iconAlt: 'Plano Enterprise',
    features: [
      'Recursos personalizados',
      'Condições comerciais personalizadas',
      'Volume de créditos conforme a operação',
      'Solução adaptada à empresa',
      'Integrações personalizadas',
      'Atendimento comercial dedicado',
      'Configurações específicas',
    ],
    recurring: true,
  },
};

const creditPackages: Record<string, ProductData> = {
  '100': {
    type: 'purchases',
    id: '100',
    name: '100 créditos',
    description: 'Pacote avulso de créditos para utilizar na criação de Shorts.',
    price: 79.89,
    formattedPrice: 'R$ 79,89',
    period: '',
    icon: dollarIcon,
    iconAlt: 'Créditos',
    features: [
      '100 créditos adicionados à conta',
      'Pagamento único',
      'Créditos disponíveis após confirmação',
      'Utilize conforme sua necessidade',
    ],
    recurring: false,
  },
  '110': {
    type: 'purchases',
    id: '110',
    name: '110 créditos',
    description: 'Pacote avulso de créditos para utilizar na criação de Shorts.',
    price: 87.88,
    formattedPrice: 'R$ 87,88',
    period: '',
    icon: dollarIcon,
    iconAlt: 'Créditos',
    features: [
      '110 créditos adicionados à conta',
      'Pagamento único',
      'Créditos disponíveis após confirmação',
      'Utilize conforme sua necessidade',
    ],
    recurring: false,
  },
  '120': {
    type: 'purchases',
    id: '120',
    name: '120 créditos',
    description: 'Pacote avulso de créditos para utilizar na criação de Shorts.',
    price: 95.87,
    formattedPrice: 'R$ 95,87',
    period: '',
    icon: dollarIcon,
    iconAlt: 'Créditos',
    features: [
      '120 créditos adicionados à conta',
      'Pagamento único',
      'Créditos disponíveis após confirmação',
      'Utilize conforme sua necessidade',
    ],
    recurring: false,
  },
  '150': {
    type: 'purchases',
    id: '150',
    name: '150 créditos',
    description: 'Pacote avulso de créditos para utilizar na criação de Shorts.',
    price: 119.84,
    formattedPrice: 'R$ 119,84',
    period: '',
    icon: dollarIcon,
    iconAlt: 'Créditos',
    features: [
      '150 créditos adicionados à conta',
      'Pagamento único',
      'Créditos disponíveis após confirmação',
      'Utilize conforme sua necessidade',
    ],
    recurring: false,
  },
  '200': {
    type: 'purchases',
    id: '200',
    name: '200 créditos',
    description: 'Pacote avulso de créditos para utilizar na criação de Shorts.',
    price: 159.78,
    formattedPrice: 'R$ 159,78',
    period: '',
    icon: dollarIcon,
    iconAlt: 'Créditos',
    features: [
      '200 créditos adicionados à conta',
      'Pagamento único',
      'Créditos disponíveis após confirmação',
      'Utilize conforme sua necessidade',
    ],
    recurring: false,
  },
};

const watermarkProduct: ProductData = {
  type: 'watermark',
  id: 'watermark',
  name: 'Remoção de marca d’água',
  description: 'Remova a marca d’água HORCVS CLIPES dos seus vídeos.',
  price: 38.9,
  formattedPrice: 'R$ 38,90',
  period: '/mês',
  icon: botIcon,
  iconAlt: 'Remoção de marca d’água',
  features: [
    'Remove a marca d’água HORCVS CLIPES',
    'Mantém seu plano Free',
    'Não desbloqueia recursos do Starter',
    'Cobrança mensal',
  ],
  recurring: true,
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [processing, setProcessing] = useState(false);

  const type = searchParams.get('type') as CheckoutType | null;
  const plan = searchParams.get('plan');
  const credits = searchParams.get('credits');

  const product = useMemo(() => {
    if (type === 'subscription' && plan) {
      return plans[plan] ?? null;
    }

    if (type === 'purchases' && credits) {
      return creditPackages[credits] ?? null;
    }

    if (type === 'watermark') {
      return watermarkProduct;
    }

    return null;
  }, [type, plan, credits]);

  const handleBack = () => {
    navigate(-1);
  };

  const handlePayment = async () => {
    if (!product) {
      return;
    }

    if (product.id === 'enterprise') {
      console.log('Solicitar contato Enterprise');
      return;
    }

    setProcessing(true);

    try {
      /*
       * FUTURA INTEGRAÇÃO
       *
       * Aqui entra a chamada para o backend.
       *
       * Exemplo:
       *
       * POST /api/payments/create
       *
       * {
       *   type: product.type,
       *   productId: product.id,
       *   paymentMethod
       * }
       *
       * O backend será responsável por:
       *
       * - criar a cobrança;
       * - gerar PIX ou checkout;
       * - conversar com Mercado Pago;
       * - retornar o link/QR Code;
       * - confirmar o pagamento via webhook.
       */

      console.log('Checkout:', {
        type: product.type,
        productId: product.id,
        paymentMethod,
      });

      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log('Pagamento iniciado.');
    } catch (error) {
      console.error('Erro ao iniciar pagamento:', error);
    } finally {
      setProcessing(false);
    }
  };

  if (!product) {
    return (
      <div className="w-full max-w-5xl mx-auto px-4 py-8">
        <div className="bg-surface border border-border rounded-2xl p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-danger/10 flex items-center justify-center">
            <CreditCard size={25} className="text-danger" />
          </div>

          <h1 className="text-xl font-bold text-ice">Pedido não encontrado</h1>

          <p className="text-sm text-ice-dim mt-2">
            Não foi possível identificar o produto que você deseja adquirir.
          </p>

          <button
            type="button"
            onClick={handleBack}
            className="mt-6 px-5 py-2.5 rounded-xl bg-ice text-black text-sm font-semibold hover:bg-ice/90 transition"
          >
            Voltar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* HEADER */}
      <div className="mb-6">
        <button
          type="button"
          onClick={handleBack}
          className="flex items-center gap-2 text-sm text-ice-dim hover:text-ice transition"
        >
          <ArrowLeft size={17} />
          Voltar
        </button>

        <div className="mt-5">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-ice" />
            <h1 className="text-2xl sm:text-3xl font-bold text-ice">Checkout</h1>
          </div>

          <p className="text-sm text-ice-dim mt-1">
            Revise seu pedido e escolha a forma de pagamento.
          </p>
        </div>
      </div>

      {/* CHECKOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
        {/* PAGAMENTO */}
        <div className="bg-surface border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-ice">Forma de pagamento</h2>
              <p className="text-xs text-ice-dim mt-1">
                Selecione como deseja realizar o pagamento.
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <Wallet size={19} className="text-ice" />
            </div>
          </div>

          {/* PAYMENT METHODS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* PIX */}
            <button
              type="button"
              onClick={() => setPaymentMethod('pix')}
              className={`relative text-left rounded-xl border p-4 transition-all ${
                paymentMethod === 'pix'
                  ? 'border-ice/50 bg-ice/5 ring-1 ring-ice/20'
                  : 'border-white/10 bg-white/[0.025] hover:bg-white/[0.05]'
              }`}
            >
              {paymentMethod === 'pix' && (
                <div className="absolute top-3 right-3">
                  <div className="w-5 h-5 rounded-full bg-ice flex items-center justify-center">
                    <Check size={13} className="text-black" />
                  </div>
                </div>
              )}

              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-3">
                <QrCode size={20} className="text-ice" />
              </div>

              <p className="text-sm font-semibold text-ice">PIX</p>
              <p className="text-xs text-ice-dim mt-1">Pagamento instantâneo</p>
            </button>

            {/* CARTÃO */}
            <button
              type="button"
              onClick={() => setPaymentMethod('card')}
              className={`relative text-left rounded-xl border p-4 transition-all ${
                paymentMethod === 'card'
                  ? 'border-ice/50 bg-ice/5 ring-1 ring-ice/20'
                  : 'border-white/10 bg-white/[0.025] hover:bg-white/[0.05]'
              }`}
            >
              {paymentMethod === 'card' && (
                <div className="absolute top-3 right-3">
                  <div className="w-5 h-5 rounded-full bg-ice flex items-center justify-center">
                    <Check size={13} className="text-black" />
                  </div>
                </div>
              )}

              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-3">
                <CreditCard size={20} className="text-ice" />
              </div>

              <p className="text-sm font-semibold text-ice">Cartão</p>
              <p className="text-xs text-ice-dim mt-1">Crédito ou débito</p>
            </button>
          </div>

          {/* PAYMENT FORM PLACEHOLDER */}
          <div className="mt-6">
            {paymentMethod === 'pix' && (
              <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    <QrCode size={18} className="text-ice" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-ice">
                      Pagamento via PIX
                    </h3>
                    <p className="text-xs text-ice-dim mt-1 leading-relaxed">
                      Após continuar, o sistema irá gerar o QR Code e o código
                      PIX para pagamento.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    <CreditCard size={18} className="text-ice" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-ice">
                      Pagamento com cartão
                    </h3>
                    <p className="text-xs text-ice-dim mt-1 leading-relaxed">
                      Os dados do cartão serão processados de forma segura
                      pelo gateway de pagamento.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SECURITY */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="flex flex-wrap gap-5">
              <div className="flex items-center gap-2">
                <Lock size={15} className="text-ice/50" />
                <span className="text-[11px] text-ice-dim">
                  Pagamento protegido
                </span>
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-ice/50" />
                <span className="text-[11px] text-ice-dim">Ambiente seguro</span>
              </div>
            </div>
          </div>
        </div>

        {/* RESUMO */}
        <div className="bg-surface border border-border rounded-2xl p-6 h-fit lg:sticky lg:top-6">
          <div className="flex items-center gap-3 pb-5 border-b border-white/10">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <img
                src={product.icon}
                alt={product.iconAlt}
                className="w-8 h-8 object-contain"
              />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider font-semibold text-ice/40">
                Seu pedido
              </p>
              <h2 className="text-base font-bold text-ice mt-0.5">
                {product.name}
              </h2>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="py-5 border-b border-white/10">
            <p className="text-xs text-ice-dim leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* FEATURES */}
          <div className="py-5 border-b border-white/10">
            <p className="text-[10px] uppercase tracking-wider font-semibold text-ice/40 mb-3">
              Incluído
            </p>

            <div className="space-y-2.5">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-ice/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={10} className="text-ice" />
                  </div>
                  <span className="text-xs text-ice/70 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* PRICE */}
          <div className="py-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-wider font-semibold text-ice/40">
                  Total
                </p>

                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-bold text-ice">
                    {product.formattedPrice}
                  </span>

                  {product.period && (
                    <span className="text-xs text-ice-dim">{product.period}</span>
                  )}
                </div>
              </div>

              {product.recurring && (
                <span className="text-[9px] px-2 py-1 rounded-full bg-white/5 border border-white/10 text-ice-dim">
                  Recorrente
                </span>
              )}
            </div>
          </div>

          {/* CTA */}
          <button
            type="button"
            disabled={processing}
            onClick={handlePayment}
            className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all ${
              processing
                ? 'bg-ice/50 text-black cursor-wait'
                : 'bg-ice text-black hover:bg-ice/90 hover:scale-[1.01]'
            }`}
          >
            {processing ? (
              <>
                <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                Processando...
              </>
            ) : (
              <>
                {product.type === 'subscription'
                  ? 'Solicitar proposta'
                  : product.recurring
                    ? 'Continuar para pagamento'
                    : 'Comprar agora'}
                <ChevronRight size={16} />
              </>
            )}
          </button>

          {/* LEGAL */}
          <p className="text-[9px] text-ice/25 text-center leading-relaxed mt-4">
            Ao continuar, você concorda com nossos Termos de Serviço e Política
            de Privacidade.
          </p>
        </div>
      </div>

      {/* FOOTER */}
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-6 text-[10px] text-ice/30">
        <span className="flex items-center gap-1.5">
          <Lock size={12} />
          Pagamento seguro
        </span>

        <span className="flex items-center gap-1.5">
          <ShieldCheck size={12} />
          Ambiente protegido
        </span>

        <span className="flex items-center gap-1.5">
          <CreditCard size={12} />
          Pagamento online
        </span>
      </div>
    </div>
  );
}