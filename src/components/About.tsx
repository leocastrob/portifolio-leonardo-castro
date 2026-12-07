import { motion } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import SectionEyebrow from './ui/SectionEyebrow';
import Badge from './ui/Badge';
import Panel from './ui/Panel';
import Reveal from './ui/Reveal';
import { certificationsList, educationList, principles, skillGroups } from '../data/skills';

const About = () => {
  return (
    <div className="space-y-16">
      <div>
        <Reveal>
          <SectionEyebrow
            index="03"
            label="Como eu penso"
            heading="Princípios de engenharia no dia a dia"
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal
              key={principle.id}
              delay={Math.min(index, 4) * 70}
              className={
                principles.length % 2 === 1 && index === principles.length - 1
                  ? 'sm:col-span-2'
                  : ''
              }
            >
              <Panel className="h-full p-5">
                <h3 className="font-display text-lg font-bold text-paper">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper-muted">
                  {principle.description}
                </p>
              </Panel>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="space-y-10">
        <Reveal>
          <SectionEyebrow
            index="04"
            label="Sobre mim"
            heading="Da modelagem do banco à experiência final"
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-4 text-paper-muted lg:col-span-5">
            <p className="leading-relaxed">
              Sou desenvolvedor Full Stack atuando em sistemas de missão crítica para
              infraestrutura — envolvendo pagamentos de pedágio, monitoramento de equipamentos e
              gestão de incidentes por vídeo. Trabalho de ponta a ponta no ciclo do software:
              desenho a arquitetura, integro APIs complexas, escrevo a regra de negócio, garanto a
              qualidade com testes automatizados e acompanho a entrega até a produção.
            </p>
            <p className="leading-relaxed">
              Ao longo da minha trajetória em empresas como{' '}
              <strong className="font-semibold text-paper">VMarket Food Solutions</strong> e{' '}
              <strong className="font-semibold text-paper">We Make</strong>, atuei na modernização
              de sistemas legados, otimização de consultas SQL e construção de interfaces
              escaláveis conectadas a back-ends robustos, pipelines de CI/CD (Docker, Jenkins,
              Linux, Nginx) e análise estática com SonarQube.
            </p>
            <p className="leading-relaxed">
              Sou graduando em{' '}
              <strong className="font-semibold text-paper">
                Análise e Desenvolvimento de Sistemas
              </strong>
              , com formações técnicas pelo SENAI-SP e certificações Microsoft em nuvem e IA
              (AI-900, PL-900). Fora do horário comercial, opero um{' '}
              <strong className="font-semibold text-paper">homelab distribuído em dois nós</strong>{' '}
              (Mini PC Linux isolado na LAN com microserviços em Go + Moto G6 Plus 24/7 a ~3W
              orquestrando uma cadeia Multi-Cloud de IA), além de arquitetar sistemas completos
              como um <strong className="font-semibold text-paper">CRM para gestão de clínicas</strong>{' '}
              (multi-tenant para consultórios de psicologia com 418 testes) e o{' '}
              <strong className="font-semibold text-paper">Gestor Financeiro</strong>.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {skillGroups.map((group, index) => (
              <Reveal
                key={group.id}
                delay={Math.min(index, 4) * 65}
                className={
                  skillGroups.length % 2 === 1 && index === skillGroups.length - 1
                    ? 'sm:col-span-2'
                    : ''
                }
              >
                <Panel className="h-full p-4">
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-port-strong">
                    {group.label}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                </Panel>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Formação acadêmica & técnica */}
        <Reveal delay={70}>
          <Panel className="p-6 sm:p-7">
            <div className="mb-5 flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-signal" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-paper">
                Formação acadêmica & técnica
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {educationList.map((edu) => (
                <div
                  key={edu.id}
                  className={`rounded-sm border p-4 transition-colors ${
                    edu.highlight
                      ? 'border-signal/45 bg-signal/[0.04]'
                      : 'border-ink-line/80 bg-ink/40'
                  }`}
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-port-strong">
                    {edu.period}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold leading-snug text-paper">
                    {edu.course}
                  </div>
                  <div className="mt-1 text-xs text-paper-muted">{edu.institution}</div>
                </div>
              ))}
            </div>
          </Panel>
        </Reveal>

        {/* Licenças & Certificações verificáveis */}
        <Reveal delay={110}>
          <Panel className="p-6 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-port-strong" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-paper">
                  Licenças & certificações
                </h3>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-paper-muted">
                {certificationsList.length} credenciais verificáveis
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {certificationsList.map((cert) => {
                const content = (
                  <div className="flex h-full flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                        <span className="text-port-strong">{cert.issuer}</span>
                        <span className="text-paper-muted">{cert.issuedAt}</span>
                      </div>
                      <div className="mt-1.5 font-display text-sm font-bold leading-snug text-paper transition-colors group-hover/cert:text-signal-strong">
                        {cert.title}
                      </div>
                    </div>
                    {cert.credentialUrl && (
                      <div className="inline-flex items-center gap-1 font-mono text-[11px] text-signal">
                        <span>Ver credencial</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cert:-translate-y-0.5 group-hover/cert:translate-x-0.5" />
                      </div>
                    )}
                  </div>
                );

                return cert.credentialUrl ? (
                  <motion.a
                    key={cert.id}
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group/cert block rounded-sm border border-ink-line/80 bg-ink/40 p-4 transition-colors hover:border-port/50 hover:bg-ink/70"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <div
                    key={cert.id}
                    className="rounded-sm border border-ink-line/80 bg-ink/40 p-4"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </Panel>
        </Reveal>
      </div>
    </div>
  );
};

export default About;
