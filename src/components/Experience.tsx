import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import SectionEyebrow from './ui/SectionEyebrow';
import Badge from './ui/Badge';
import Panel from './ui/Panel';
import { MOTION_EASE } from '../lib/motion';

interface FocusMetric {
  label: string;
  value: number;
  accent: 'signal' | 'port';
}

interface ExperienceItem {
  step: string;
  company: string;
  roleTitle: string;
  periodContext: string;
  location: string;
  context: string;
  responsibility: string;
  impact: string;
  focusMetrics: FocusMetric[];
  stack: string[];
}

const experiences: ExperienceItem[] = [
  {
    step: '01',
    company: 'Sistemas de Missão Crítica — Infraestrutura',
    roleTitle: 'Desenvolvedor Full Stack',
    periodContext: 'Atuação atual · Ciclo completo até produção',
    location: 'São José dos Campos, SP',
    context:
      'Sistemas críticos de infraestrutura rodoviária envolvendo pagamentos de pedágio, monitoramento de equipamentos em campo e gestão de incidentes por vídeo.',
    responsibility:
      'Atuo ponta a ponta no ciclo do software: desenho da arquitetura, integração de APIs complexas, implementação de regras de negócio, testes automatizados (TDD/BDD) e entrega com Docker e CI/CD.',
    impact:
      'Plataformas em produção com código desacoplado, migrações sem parada operacional, análise estática com SonarQube e pipelines containerizados confiáveis.',
    focusMetrics: [
      { label: 'Arquitetura & APIs', value: 94, accent: 'signal' },
      { label: 'Qualidade & Testes', value: 88, accent: 'port' },
      { label: 'Docker & CI/CD', value: 85, accent: 'signal' },
    ],
    stack: ['TypeScript', 'Vue.js', 'React', 'Node.js', 'Docker', 'Jenkins', 'SonarQube'],
  },
  {
    step: '02',
    company: 'VMarket Food Solutions',
    roleTitle: 'Desenvolvedor Front-end (com colaboração Back-end)',
    periodContext: 'Abr 2025 – Jan 2026 · 10 meses',
    location: 'São José dos Campos, SP · Presencial',
    context:
      'Sistemas web corporativos e legados de gestão que precisavam de modernização no front-end, redução de acoplamento e maior agilidade nas telas e relatórios operacionais.',
    responsibility:
      'Refatorei e modernizei interfaces legadas (Vue.js, JavaScript, jQuery, HTML5/CSS3), criei componentes reutilizáveis e atuei em conjunto no Back-End revisando regras de negócio e otimizando queries SQL.',
    impact:
      'Arquitetura front-end mais organizada e sustentável, menor tempo de resposta em telas e relatórios críticos e maior estabilidade contínua em produção.',
    focusMetrics: [
      { label: 'Modernização de Legado', value: 95, accent: 'port' },
      { label: 'Vue.js & Componentes', value: 90, accent: 'signal' },
      { label: 'Back-End & Otimização SQL', value: 82, accent: 'port' },
    ],
    stack: ['Vue.js', 'JavaScript', 'SQL', 'jQuery', 'HTML5', 'CSS3'],
  },
  {
    step: '03',
    company: 'We Make',
    roleTitle: 'Estagiário Front-end',
    periodContext: 'Mai 2023 – Abr 2025 · 2 anos',
    location: 'São José dos Campos, SP · Remoto',
    context:
      'Desenvolvimento e manutenção contínua de interfaces web dinâmicas e responsivas para múltiplos clientes, com alta exigência de fidelidade a protótipos de UI/UX.',
    responsibility:
      'Construí layouts mobile-first e componentes reutilizáveis com gerenciamento de estado em React, integrei APIs REST, refatorei código legado e colaborei via Git (branches, PRs e code reviews) com design e engenharia.',
    impact:
      'Consistência visual entre navegadores e dispositivos, melhoria de performance no carregamento de páginas e base sólida em trabalho colaborativo de produto.',
    focusMetrics: [
      { label: 'React & UI Responsiva', value: 92, accent: 'signal' },
      { label: 'Integração APIs REST', value: 86, accent: 'port' },
      { label: 'Performance & Code Review', value: 84, accent: 'signal' },
    ],
    stack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'APIs REST', 'Git'],
  },
  {
    step: '04',
    company: 'Homelab Distribuído, Edge Android & CRM de Clínica',
    roleTitle: 'Infraestrutura 24/7, Go, IA Multi-Cloud & SaaS Multi-Tenant',
    periodContext: 'Contínuo · Engenharia na prática fora do horário comercial',
    location: 'Mini PC Linux (LAN) + Edge Moto G6 Plus (~3W)',
    context:
      'Laboratório real em dois nós — Mini PC Linux isolado na rede local (12+ containers Docker) integrado a um Moto G6 Plus 24/7 com nobreak nativo por bateria — somado à construção de um CRM completo para gestão de clínicas de psicologia.',
    responsibility:
      'Reescrevi serviços críticos do homelab em Go (imagens distroless de ~16 MB), criei travas de disco via systemd/udev, cadeia Multi-Cloud de IA com circuit-breaker (Gemini → NVIDIA NIM → OpenRouter) e arquitetei o CRM de clínica ponta a ponta (Vue 3, Express, Prisma, PostgreSQL).',
    impact:
      'Operação estável 24/7 (~35 MB RAM no agente WhatsApp, ~8 MiB nos serviços em Go), 418 testes passando no CRM de clínica e domínio concreto conectando código, banco, IA e infraestrutura.',
    focusMetrics: [
      { label: 'Go, Docker & Linux', value: 92, accent: 'port' },
      { label: 'IA Multi-Cloud & Automação', value: 90, accent: 'signal' },
      { label: 'Arquitetura SaaS & Testes', value: 94, accent: 'port' },
    ],
    stack: ['Go', 'Docker', 'Linux', 'PostgreSQL', 'Prisma', 'IA Multi-Cloud', 'Fastify'],
  },
];

function ExperienceStepCard({
  item,
  index,
  isActive,
  onActivate,
  setNodeRef,
}: {
  item: ExperienceItem;
  index: number;
  isActive: boolean;
  onActivate: (idx: number) => void;
  setNodeRef: (el: HTMLDivElement | null) => void;
}) {
  const localRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(localRef, {
    amount: 'some',
    margin: '-40% 0px -40% 0px',
  });

  useEffect(() => {
    if (inView) {
      onActivate(index);
    }
  }, [inView, index, onActivate]);

  const attachRef = useCallback(
    (node: HTMLDivElement | null) => {
      localRef.current = node;
      setNodeRef(node);
    },
    [setNodeRef],
  );

  return (
    <motion.div
      ref={attachRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, ease: MOTION_EASE }}
      className="relative scroll-mt-28"
    >
      {/* Mobile/tablet timeline marker */}
      <span
        className={`absolute -left-[30px] top-6 h-2.5 w-2.5 rounded-full border-2 transition-colors duration-300 sm:-left-[62px] lg:hidden ${
          isActive ? 'border-signal bg-signal' : 'border-port bg-ink'
        }`}
        aria-hidden="true"
      />

      <Panel
        className={`p-6 transition-colors duration-300 sm:p-7 ${
          isActive ? 'border-signal/60 shadow-lg shadow-signal/5' : 'border-ink-line'
        }`}
      >
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-port-strong">
            {item.periodContext}
          </span>
          <span className="font-mono text-xs font-semibold text-signal lg:hidden">
            {item.step}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-paper sm:text-2xl">{item.company}</h3>
        <p className="mt-0.5 font-mono text-xs text-paper-muted">
          {item.roleTitle} · {item.location}
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <div className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-paper-muted">
              Contexto
            </div>
            <p className="text-sm leading-relaxed text-paper/90">{item.context}</p>
          </div>

          <div>
            <div className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-port-strong">
              Responsabilidade
            </div>
            <p className="text-sm leading-relaxed text-paper/90">{item.responsibility}</p>
          </div>

          <div className="rounded-sm border border-ink-line/80 bg-ink/55 p-3.5">
            <div className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-signal">
              Impacto
            </div>
            <p className="text-sm leading-relaxed text-paper">{item.impact}</p>
          </div>
        </div>

        <div className="mt-5 space-y-2.5 border-t border-ink-line/80 pt-4 lg:hidden">
          <div className="font-mono text-[0.68rem] uppercase tracking-[0.15em] text-paper-muted">
            Foco da atuação
          </div>
          {item.focusMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-paper/85">{metric.label}</span>
                <span
                  className={
                    metric.accent === 'signal' ? 'text-signal' : 'text-port-strong'
                  }
                >
                  {metric.value}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: metric.value / 100 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, ease: MOTION_EASE }}
                  className={`h-full origin-left rounded-full ${
                    metric.accent === 'signal'
                      ? 'bg-gradient-to-r from-signal to-signal-strong'
                      : 'bg-gradient-to-r from-port to-port-strong'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 lg:hidden">
          {item.stack.map((tech) => (
            <Badge key={tech} variant="port">
              {tech}
            </Badge>
          ))}
        </div>
      </Panel>
    </motion.div>
  );
}

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const current = experiences[activeIndex];

  const handleStepClick = (idx: number) => {
    setActiveIndex(idx);
    stepRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
      >
        <SectionEyebrow
          index="02"
          label="Trajetória & Experiência"
          heading="Do front-end responsivo a sistemas críticos em produção"
        />
      </motion.div>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Sticky Column (Desktop) */}
        <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block lg:self-start">
          <Panel className="overflow-hidden border-ink-line/90 p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: MOTION_EASE }}
              >
                <div className="flex items-baseline justify-between">
                  <span
                    className="select-none font-display text-6xl font-extrabold leading-none tracking-tight text-transparent"
                    style={{ WebkitTextStroke: '1.5px #e98a3b' }}
                  >
                    {current.step}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-paper-muted">
                    {activeIndex + 1} / {experiences.length}
                  </span>
                </div>

                <div className="mt-5">
                  <div className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-port-strong">
                    {current.periodContext}
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-paper">
                    {current.company}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-paper-muted">{current.roleTitle}</p>
                </div>

                {/* Visual focus metric bars */}
                <div className="mt-5 space-y-2.5 border-t border-ink-line/80 pt-4">
                  <div className="font-mono text-[0.68rem] uppercase tracking-[0.15em] text-paper-muted">
                    Foco da atuação
                  </div>
                  {current.focusMetrics.map((metric) => (
                    <div key={metric.label} className="space-y-1">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="text-paper/85">{metric.label}</span>
                        <span
                          className={
                            metric.accent === 'signal' ? 'text-signal' : 'text-port-strong'
                          }
                        >
                          {metric.value}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: metric.value / 100 }}
                          transition={{ duration: 0.5, ease: MOTION_EASE }}
                          className={`h-full origin-left rounded-full ${
                            metric.accent === 'signal'
                              ? 'bg-gradient-to-r from-signal to-signal-strong'
                              : 'bg-gradient-to-r from-port to-port-strong'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-t border-ink-line/80 pt-4">
                  <div className="mb-2.5 font-mono text-[0.68rem] uppercase tracking-[0.15em] text-paper-muted">
                    Stack aplicada
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {current.stack.map((tech) => (
                      <Badge key={tech} variant="port">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Clickable step progress dots */}
            <div
              className="mt-6 flex items-center gap-2 border-t border-ink-line/60 pt-4"
              role="tablist"
              aria-label="Navegar pelas etapas da trajetória"
            >
              {experiences.map((exp, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={exp.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Etapa ${exp.step}: ${exp.company}`}
                    onClick={() => handleStepClick(idx)}
                    className="group/dot flex items-center py-1.5 focus-visible:outline-none"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isSelected
                          ? 'w-8 bg-signal'
                          : 'w-2.5 bg-ink-line group-hover/dot:w-4 group-hover/dot:bg-paper-muted'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </Panel>
        </div>

        {/* Right Scrolling Column */}
        <div className="space-y-8 lg:col-span-7">
          {experiences.map((item, idx) => (
            <ExperienceStepCard
              key={item.step}
              item={item}
              index={idx}
              isActive={activeIndex === idx}
              onActivate={setActiveIndex}
              setNodeRef={(el) => {
                stepRefs.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
