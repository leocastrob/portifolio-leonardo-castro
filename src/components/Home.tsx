import { Download, ArrowDown } from 'lucide-react';
import fotoPerfil from '../midias/foto-perfil.jpeg';
import curriculoPdf from '../midias/CurriculoLeonardoCastro.pdf';
import Button from './ui/Button';
import Panel from './ui/Panel';
import Reveal from './ui/Reveal';
import { coreStack } from '../data/skills';

const Home = () => {
  const handleDownloadCV = () => {
    window.open(curriculoPdf, '_blank');
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(233,138,59,0.08), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 px-4 py-32 text-center sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <Reveal eager>
            <div className="relative mb-8">
              <div className="relative z-10 h-32 w-32 overflow-hidden rounded-full border-2 border-ink-line">
                <img src={fotoPerfil} alt="Leonardo Castro" className="h-full w-full object-cover" />
              </div>
              <div
                className="absolute -inset-1.5 animate-ring-pulse rounded-full border border-signal/30"
                aria-hidden="true"
              />
            </div>
          </Reveal>

          <Reveal eager delay={100}>
            <h1 className="font-display text-4xl font-bold leading-tight text-paper sm:text-5xl md:text-6xl">
              Fullstack. Do banco à interface.
            </h1>
          </Reveal>

          <Reveal eager delay={200}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-paper-muted sm:text-xl">
              {coreStack.join(' · ')} — arquitetura de sistemas, integração de API e lógica de
              negócio complexa.
            </p>
          </Reveal>

          <Reveal eager delay={300}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button onClick={() => scrollTo('projetos')} className="w-full justify-center sm:w-auto">
                Ver projetos
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </Button>
              <Button
                variant="secondary"
                onClick={() => scrollTo('contato')}
                className="w-full justify-center sm:w-auto"
              >
                Falar comigo
              </Button>
            </div>
          </Reveal>

          <Reveal eager delay={400}>
            <button
              onClick={handleDownloadCV}
              className="mt-6 inline-flex items-center gap-2 font-body text-sm text-paper-muted transition-colors hover:text-signal"
            >
              <Download className="h-4 w-4" />
              Baixar currículo
            </button>
          </Reveal>

          <Reveal eager delay={500}>
            <Panel className="mt-16 w-full max-w-sm p-5 text-left font-mono text-sm">
              <div className="mb-3 text-paper-muted">// sobre-mim.ts</div>
              <div className="leading-relaxed">
                <span className="text-port">interface</span>{' '}
                <span className="text-signal">Desenvolvedor</span> {'{'}
                <div className="pl-4">
                  stack:{' '}
                  <span className="text-port-strong">
                    [{coreStack.map((tech) => `'${tech}'`).join(', ')}]
                  </span>
                </div>
                <div className="pl-4">
                  foco:{' '}
                  <span className="text-port-strong">
                    'arquitetura' | 'integração' | 'refatoração'
                  </span>
                </div>
                <div className="pl-4">
                  produção: <span className="text-signal-strong">true</span>
                </div>
                {'}'}
              </div>
            </Panel>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default Home;
