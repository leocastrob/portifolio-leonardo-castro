import SectionEyebrow from './ui/SectionEyebrow';
import Badge from './ui/Badge';
import Panel from './ui/Panel';
import Reveal from './ui/Reveal';
import { principles, skillGroups } from '../data/skills';

const About = () => {
  return (
    <div className="space-y-16">
      <div>
        <Reveal>
          <SectionEyebrow index="02" label="Como eu penso" />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal key={principle.id} delay={Math.min(index, 3) * 80}>
              <Panel className="p-5">
                <h3 className="font-display text-lg font-bold text-paper">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper-muted">
                  {principle.description}
                </p>
              </Panel>
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <Reveal>
          <SectionEyebrow index="03" label="Sobre mim" />
        </Reveal>
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal className="space-y-4 text-paper-muted">
            <p className="leading-relaxed">
              Sou desenvolvedor fullstack e estudante de Análise e Desenvolvimento de Sistemas /
              Engenharia de Software, com formação técnica complementar em desenvolvimento pelo
              SENAI-SP e certificações Microsoft em fundamentos de nuvem e IA (AI-900, PL-900).
              Trabalho na fronteira entre front-end e back-end: desenho a arquitetura de um
              sistema, integro as APIs que ele precisa conversar e escrevo a lógica de negócio que
              faz tudo funcionar sem quebrar em produção.
            </p>
            <p className="leading-relaxed">
              Hoje atuo em sistemas de infraestrutura rodoviária — pagamento de pedágio,
              monitoramento de equipamentos e monitoramento de incidentes por vídeo — onde
              integração de API complexa e responsividade não são um extra, são requisito. Em
              paralelo, mantenho projetos pessoais como o{' '}
              <strong className="font-semibold text-paper">Gestor Financeiro</strong>, um bot de
              WhatsApp que categoriza meus gastos automaticamente e roda de verdade no meu próprio
              celular.
            </p>
            <p className="leading-relaxed">
              Minha stack principal é <strong className="font-semibold text-paper">Vue.js, React,
              TypeScript e PHP</strong>, mas o que me interessa não é a ferramenta — é o problema
              que ela resolve.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <Reveal key={group.id} delay={Math.min(index, 4) * 80}>
                <Panel className="p-4">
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
      </div>
    </div>
  );
};

export default About;
