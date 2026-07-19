import React, { type FormEvent, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BadgeCheck,
  BarChart3,
  BellRing,
  Building2,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Factory,
  FileCheck2,
  Home,
  Hotel,
  Layers3,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  Radar,
  ShieldCheck,
  ShoppingBag,
  SprayCan,
  Star,
  Stethoscope,
  Store,
  Utensils,
  Warehouse,
  X,
  type LucideIcon,
} from 'lucide-react';
import './styles.css';

const PHONE_DISPLAY = '(13) 3000-0000';
const WHATSAPP_URL =
  'https://wa.me/551330000000?text=Ola%2C%20vim%20pelo%20site%20e%20quero%20um%20orcamento%20de%20dedetizacao.';
const EMAIL = 'contato@seudominio.com.br';

type Service = {
  title: string;
  summary: string;
  points: string[];
  icon: LucideIcon;
};

type Plan = {
  id: string;
  name: string;
  headline: string;
  description: string;
  features: string[];
  badge: string;
};

type Industry = {
  name: string;
  detail: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    title: 'Dedetização residencial',
    summary: 'Tratamento discreto para casas, apartamentos e condomínios com orientação antes e depois da aplicação.',
    points: ['Barreiras em pontos críticos', 'Produtos regularizados', 'Retorno orientado ao ambiente'],
    icon: Home,
  },
  {
    title: 'Controle comercial',
    summary: 'Programa para restaurantes, mercados, clínicas, hotéis e lojas com agenda adaptada ao funcionamento.',
    points: ['Aplicação fora do pico', 'Relatório para auditoria', 'Plano por nível de risco'],
    icon: Store,
  },
  {
    title: 'Pest management industrial',
    summary: 'Monitoramento preventivo para fábricas, galpões, centros logísticos e áreas com exigência sanitária.',
    points: ['Mapa de dispositivos', 'Indicadores mensais', 'Protocolos por setor'],
    icon: Factory,
  },
  {
    title: 'Desratização monitorada',
    summary: 'Inspeção de acessos, porta-iscas, acompanhamento de atividade e medidas de exclusão física.',
    points: ['Pontos de entrada', 'Iscas protegidas', 'Evidências rastreadas'],
    icon: Radar,
  },
  {
    title: 'Cupins e madeira',
    summary: 'Diagnóstico técnico para cupins subterrâneos e madeira seca, com tratamento localizado.',
    points: ['Inspeção estrutural', 'Aplicação precisa', 'Plano de prevenção'],
    icon: Layers3,
  },
  {
    title: 'Monitoramento continuo',
    summary: 'Contratos recorrentes com visitas programadas, laudo, histórico e suporte para reincidências.',
    points: ['Visitas periódicas', 'Relatórios digitais', 'Suporte prioritário'],
    icon: BarChart3,
  },
];

const plans: Plan[] = [
  {
    id: 'residencial',
    name: 'Residencial',
    headline: 'Proteção para casa e condomínio',
    description: 'Vistoria, aplicação segura, orientações para moradores e garantia documentada.',
    features: ['Controle de insetos rasteiros', 'Barreira preventiva interna e externa', 'Atendimento em horário combinado'],
    badge: 'Mais solicitado',
  },
  {
    id: 'comercial',
    name: 'Comercial',
    headline: 'Rotina limpa para empresas',
    description: 'Plano desenhado para manter operação, reputação e auditorias sanitárias sob controle.',
    features: ['Relatório técnico por visita', 'Agenda fora do horário de pico', 'Protocolos para cozinha, estoque e salão'],
    badge: 'Com laudo',
  },
  {
    id: 'industrial',
    name: 'Industrial',
    headline: 'Gestão preventiva de risco',
    description: 'Monitoramento contínuo para sites complexos, múltiplas áreas e exigências de compliance.',
    features: ['Mapa de armadilhas e porta-iscas', 'Indicadores de tendência', 'Plano de ação por criticidade'],
    badge: 'Recorrente',
  },
];

const industries: Industry[] = [
  { name: 'Restaurantes', detail: 'Cozinha, estoque, salão e área de resíduos.', icon: Utensils },
  { name: 'Condomínios', detail: 'Áreas comuns, lixeiras, garagens e jardins.', icon: Building2 },
  { name: 'Hospitais', detail: 'Ambientes sensíveis com baixa interrupção.', icon: Stethoscope },
  { name: 'Hotéis', detail: 'Quartos, lavanderia, cozinha e áreas técnicas.', icon: Hotel },
  { name: 'Varejo', detail: 'Lojas, supermercados, docas e backoffice.', icon: ShoppingBag },
  { name: 'Galpões', detail: 'Portas, docas, estruturas e armazenagem.', icon: Warehouse },
];

const process = [
  ['01', 'Diagnóstico técnico', 'Identificação da praga, nível de infestação, rotas de acesso e áreas sensíveis.'],
  ['02', 'Plano de ataque', 'Método, produtos, áreas de aplicação, isolamento necessário e medidas preventivas.'],
  ['03', 'Execução rastreável', 'Equipe uniformizada, sinalização, fotos quando aplicável e registro dos pontos tratados.'],
  ['04', 'Laudo e garantia', 'Documentação final, orientações de higiene, retorno técnico e monitoramento se contratado.'],
];

const metrics = [
  ['18+', 'anos de operação'],
  ['4.200+', 'clientes atendidos'],
  ['24h', 'suporte emergencial'],
  ['98%', 'satisfação média'],
];

function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="top-ribbon">
        <div className="container ribbon-inner">
          <span>
            <Clock3 size={15} /> Atendimento emergencial 24h
          </span>
          <span>
            <MapPin size={15} /> São Paulo e Baixada Santista
          </span>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            <MessageCircle size={15} /> WhatsApp: {PHONE_DISPLAY}
          </a>
        </div>
      </div>
      <div className="container nav-shell">
        <a className="brand" href="#inicio" onClick={close} aria-label="SEU NOME">
          <img className="brand-logo" src="/logo.png" alt="SEU NOME" />
        </a>
        <button className="menu-toggle" type="button" aria-label="Abrir menu" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Navegação principal">
          <a href="#servicos" onClick={close}>Serviços</a>
          <a href="#planos" onClick={close}>Planos</a>
          <a href="#processo" onClick={close}>Processo</a>
          <a href="#setores" onClick={close}>Setores</a>
          <a href={WHATSAPP_URL} className="nav-phone" onClick={close} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

function QuotePanel({ compact = false }: { compact?: boolean }) {
  const [property, setProperty] = useState('Comercial');
  const [pest, setPest] = useState('Baratas');
  const [urgency, setUrgency] = useState('Hoje');
  const [sent, setSent] = useState(false);

  const score = useMemo(() => {
    const propertyScore = property === 'Industrial' ? 34 : property === 'Comercial' ? 26 : 18;
    const pestScore = pest === 'Roedores' || pest === 'Cupins' ? 32 : 22;
    const urgencyScore = urgency === 'Hoje' ? 28 : urgency === 'Esta semana' ? 18 : 10;
    return Math.min(96, propertyScore + pestScore + urgencyScore);
  }, [property, pest, urgency]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
  }

  return (
    <form className={compact ? 'quote-panel quote-panel-compact' : 'quote-panel'} onSubmit={handleSubmit}>
      <div className="quote-head">
        <span className="quote-icon">
          <ClipboardCheck size={21} />
        </span>
        <div>
          <strong>Vistoria técnica</strong>
          <span>Resposta rápida com plano indicado</span>
        </div>
      </div>
      <label>
        Tipo de ambiente
        <select value={property} onChange={(event) => setProperty(event.target.value)}>
          <option>Residencial</option>
          <option>Comercial</option>
          <option>Industrial</option>
          <option>Condomínio</option>
        </select>
      </label>
      <label>
        Problema principal
        <select value={pest} onChange={(event) => setPest(event.target.value)}>
          <option>Baratas</option>
          <option>Formigas</option>
          <option>Roedores</option>
          <option>Cupins</option>
          <option>Mosquitos</option>
          <option>Não sei identificar</option>
        </select>
      </label>
      <label>
        Prazo desejado
        <select value={urgency} onChange={(event) => setUrgency(event.target.value)}>
          <option>Hoje</option>
          <option>Esta semana</option>
          <option>Preventivo mensal</option>
        </select>
      </label>
      <div className="risk-meter" aria-label={`Nivel estimado de prioridade ${score}%`}>
        <div className="risk-meter-top">
          <span>Prioridade estimada</span>
          <strong>{score}%</strong>
        </div>
        <span className="risk-track">
          <span style={{ width: `${score}%` }} />
        </span>
      </div>
      <button className="button button-primary button-whatsapp" type="submit">
        Enviar pelo WhatsApp <MessageCircle size={18} />
      </button>
      {sent ? <p className="form-feedback">Solicitação registrada para retorno comercial.</p> : null}
    </form>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="inicio">
      <div className="hero-bg" />
      <div className="container hero-grid">
        <div className="hero-copy reveal is-visible">
          <h1>
            <span className="desktop-title">Proteção técnica para manter seu ambiente limpo, seguro e sem pragas.</span>
            <span className="mobile-title" aria-hidden="true">
              <span>Proteção técnica</span>
              <span>para manter seu</span>
              <span>ambiente limpo,</span>
              <span>seguro e sem</span>
              <span>pragas.</span>
            </span>
          </h1>
          <p>
            Dedetização residencial, comercial e industrial com vistoria, aplicação planejada, laudo técnico e
            monitoramento para reduzir reincidência.
          </p>
          <div className="hero-actions">
            <a className="button button-primary button-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              Chamar no WhatsApp <MessageCircle size={18} />
            </a>
            <a className="button button-ghost" href="#contato">
              Orçamento rápido <ChevronRight size={18} />
            </a>
          </div>
          <div className="hero-proof">
            <span>
              <BadgeCheck size={18} /> Produtos regularizados
            </span>
            <span>
              <FileCheck2 size={18} /> Laudo por atendimento
            </span>
            <span>
              <BellRing size={18} /> Suporte emergencial
            </span>
          </div>
        </div>
        <div className="hero-side reveal is-visible">
          <QuotePanel />
          <div className="scan-card">
            <div>
              <span className="scan-label">Monitoramento ativo</span>
              <strong>17 pontos vistoriados</strong>
            </div>
            <span className="scan-device">
              <span />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="metrics-band" aria-label="Indicadores da SEU NOME">
      <div className="container metrics-grid">
        {metrics.map(([value, label]) => (
          <div className="metric-card reveal is-visible" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuickCta() {
  return (
    <section className="quick-cta" aria-label="Atendimento por WhatsApp">
      <div className="container quick-cta-inner">
        <div>
          <strong>Quer resolver mais rápido?</strong>
          <span>Envie uma foto ou explique o problema pelo WhatsApp.</span>
        </div>
        <a className="button button-primary button-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          Falar no WhatsApp <MessageCircle size={18} />
        </a>
      </div>
    </section>
  );
}

function SectionTitle({
  eyebrow,
  title,
  text,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`section-title ${align === 'center' ? 'section-title-center' : ''}`}>
      <span className="eyebrow eyebrow-light">{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

function Services() {
  return (
    <section className="page-section" id="servicos">
      <div className="container">
        <div className="split-head">
          <SectionTitle
            eyebrow="Serviços"
            title="A abordagem muda conforme o risco do ambiente."
            text="O foco não é só eliminar o foco atual. O plano precisa impedir retorno, proteger pessoas e deixar evidências para auditoria."
          />
          <div className="compliance-card reveal">
            <Microscope size={25} />
            <strong>Controle baseado em diagnóstico</strong>
            <span>Inspeção, identificação, intervenção e acompanhamento em um fluxo único.</span>
          </div>
        </div>
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card reveal" key={service.title}>
                <div className="service-icon">
                  <Icon size={25} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>
                      <Check size={16} /> {point}
                    </li>
                  ))}
                </ul>
                <a className="card-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  Falar no WhatsApp <MessageCircle size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const [active, setActive] = useState(plans[1].id);
  const selected = plans.find((plan) => plan.id === active) ?? plans[0];

  return (
    <section className="plans-section" id="planos">
      <div className="container plans-grid">
        <div className="plans-copy reveal">
          <SectionTitle
            eyebrow="Planos"
            title="Transforme atendimento pontual em proteção contínua."
            text="Empresas profissionais vendem previsibilidade: primeira vistoria, tratamento sob medida, visitas recorrentes e garantia quando necessário."
          />
          <div className="plan-tabs" role="tablist" aria-label="Tipos de plano">
            {plans.map((plan) => (
              <button
                key={plan.id}
                className={plan.id === active ? 'is-active' : ''}
                type="button"
                onClick={() => setActive(plan.id)}
              >
                {plan.name}
              </button>
            ))}
          </div>
        </div>
        <div className="plan-detail reveal">
          <span className="plan-badge">{selected.badge}</span>
          <h3>{selected.headline}</h3>
          <p>{selected.description}</p>
          <ul>
            {selected.features.map((feature) => (
              <li key={feature}>
                <ShieldCheck size={18} /> {feature}
              </li>
            ))}
          </ul>
          <a href={WHATSAPP_URL} className="button button-dark" target="_blank" rel="noreferrer">
            Pedir pelo WhatsApp <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="page-section process-section" id="processo">
      <div className="container">
        <SectionTitle
          align="center"
          eyebrow="Processo"
          title="O cliente entende o que será feito antes da aplicação."
          text="A clareza operacional aumenta a confiança, reduz objeções e facilita contratos recorrentes."
        />
        <div className="process-timeline">
          {process.map(([number, title, text]) => (
            <article className="process-step reveal" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="industries-section" id="setores">
      <div className="container">
        <div className="industries-layout">
          <div className="industries-panel reveal">
            <SectionTitle
              eyebrow="Setores"
              title="Uma página forte mostra que a empresa entende cada ambiente."
              text="Por isso o site separa risco residencial, comercial e industrial, em vez de vender uma dedetização genérica."
            />
            <div className="guarantee-box">
              <Leaf size={22} />
              <div>
                <strong>Aplicação responsável</strong>
                <span>Métodos direcionados, menos improviso e orientação de higiene para o pós-serviço.</span>
              </div>
            </div>
          </div>
          <div className="industry-grid">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <article className="industry-card reveal" key={industry.name}>
                  <Icon size={24} />
                  <h3>{industry.name}</h3>
                  <p>{industry.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="trust-section">
      <div className="container trust-grid">
        <div className="trust-card reveal">
          <div className="rating">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star key={item} size={18} fill="currentColor" />
            ))}
          </div>
          <p>
            "A equipe explicou o tratamento, sinalizou as áreas e entregou o laudo no mesmo dia. O atendimento ficou
            muito acima do que tínhamos contratado antes."
          </p>
          <strong>Rede Gastronômica, Santos</strong>
        </div>
        <div className="trust-list reveal">
          <span className="eyebrow eyebrow-light">Provas de confiança</span>
          <h2>O site precisa responder as dúvidas antes da primeira ligação.</h2>
          <ul>
            <li>
              <ShieldCheck size={20} /> Garantia escrita conforme o serviço contratado
            </li>
            <li>
              <FileCheck2 size={20} /> Laudo técnico para empresas, condomínios e auditorias
            </li>
            <li>
              <SprayCan size={20} /> Produtos e métodos definidos por diagnóstico
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contato">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <span className="eyebrow">Orçamento técnico</span>
          <h2>Receba um plano indicado para seu ambiente.</h2>
          <p>
            Informe o tipo de local, o problema principal e a urgência. A equipe retorna com a melhor janela de vistoria
            e as orientações iniciais.
          </p>
          <div className="contact-actions">
            <a className="button button-primary button-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> Chamar no WhatsApp
            </a>
            <a className="button button-ghost" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        </div>
        <div className="reveal">
          <QuotePanel compact />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand footer-brand" href="#inicio" aria-label="SEU NOME">
            <img className="brand-logo" src="/logo.png" alt="SEU NOME" />
          </a>
          <p>Serviços de dedetização com vistoria, laudo técnico, segurança operacional e planos recorrentes.</p>
        </div>
        <div>
          <strong>Serviços</strong>
          <a href="#servicos">Dedetização</a>
          <a href="#servicos">Desratização</a>
          <a href="#servicos">Cupins</a>
          <a href="#planos">Monitoramento</a>
        </div>
        <div>
          <strong>Empresa</strong>
          <a href="#processo">Processo</a>
          <a href="#setores">Setores</a>
          <a href="#contato">Orçamento</a>
        </div>
        <div>
          <strong>Contato</strong>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp: {PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span>Seg - Sáb: 7h às 19h</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 SEU NOME.</span>
        <span>CNPJ 00.000.000/0001-00 · Registro técnico sob consulta</span>
      </div>
    </footer>
  );
}

function App() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Metrics />
        <QuickCta />
        <Services />
        <Plans />
        <Process />
        <Industries />
        <Trust />
        <Contact />
      </main>
      <a className="floating-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
        <MessageCircle size={22} />
        <span>WhatsApp</span>
      </a>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
