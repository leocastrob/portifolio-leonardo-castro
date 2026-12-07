import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion';
import { Download, ArrowDown } from 'lucide-react';
import fotoPerfil from '../midias/foto-perfil.jpeg';
import curriculoPdf from '../midias/CurriculoLeonardoCastro.pdf';
import Button from './ui/Button';
import Magnetic from './ui/Magnetic';
import InteractiveLaptop3D from './ui/InteractiveLaptop3D';
import { coreStack } from '../data/skills';
import { MOTION_EASE } from '../lib/motion';

const MaskedLine = ({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => (
  <div className="overflow-hidden">
    <motion.div
      initial={{ y: '105%', opacity: 0.001 }}
      animate={{ y: '0%', opacity: 1 }}
      transition={{ duration: 0.62, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  </div>
);

const Home = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Pixel offset for cursor-reactive background glow
  const glowRawX = useMotionValue(0);
  const glowRawY = useMotionValue(0);
  const glowX = useSpring(glowRawX, { stiffness: 110, damping: 24, mass: 0.6 });
  const glowY = useSpring(glowRawY, { stiffness: 110, damping: 24, mass: 0.6 });

  // Normalized [-0.5, 0.5] mouse values for 3D Laptop & floating badges parallax
  const mouseNormX = useMotionValue(0);
  const mouseNormY = useMotionValue(0);

  // Scroll-linked parallax & 3D rotation for the laptop as the user leaves Hero
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    glowRawX.set(relX - rect.width / 2);
    glowRawY.set(relY - rect.height / 2);

    mouseNormX.set(relX / rect.width - 0.5);
    mouseNormY.set(relY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseNormX.set(0);
    mouseNormY.set(0);
  };

  const handleDownloadCV = () => {
    window.open(curriculoPdf, '_blank');
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Static ambient top + right radial lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 25% 15%, rgba(233,138,59,0.09), transparent 70%), radial-gradient(ellipse 65% 55% at 80% 50%, rgba(73,184,176,0.08), transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Interactive GPU-accelerated cursor glow (zero React re-renders) */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-65 will-change-transform"
        aria-hidden="true"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(233,138,59,0.13) 0%, rgba(73,184,176,0.07) 42%, transparent 72%)',
          }}
        />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ================= LEFT COLUMN: COPY & CTAs ================= */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            {/* Avatar + identity pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: MOTION_EASE }}
              className="mb-7 inline-flex items-center gap-3.5 rounded-full border border-ink-line/80 bg-ink-raised/70 py-1.5 pl-1.5 pr-4 shadow-lg shadow-black/25 backdrop-blur-md"
            >
              <div className="relative">
                <div className="relative z-10 h-11 w-11 overflow-hidden rounded-full border border-signal/50">
                  <img
                    src={fotoPerfil}
                    alt="Leonardo Castro"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className="animate-ring-pulse absolute -inset-1 rounded-full border border-signal/35"
                  aria-hidden="true"
                />
              </div>
              <div className="text-left">
                <div className="font-display text-sm font-bold leading-tight text-paper">
                  Leonardo Castro
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-port-strong">
                  <span className="h-1.5 w-1.5 rounded-full bg-port shadow-[0_0_6px_#49b8b0]" />
                  <span>São José dos Campos, SP · Full Stack</span>
                </div>
              </div>
            </motion.div>

            {/* Masked Typography Reveal (80ms stagger, <= 1s total) */}
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-paper sm:text-5xl xl:text-[3.5rem]">
              <MaskedLine delay={0.04}>
                Fullstack<span className="text-signal">.</span>
              </MaskedLine>
              <MaskedLine delay={0.12}>
                Do banco à{' '}
                <span className="bg-gradient-to-r from-paper via-signal-strong to-port-strong bg-clip-text text-transparent">
                  interface.
                </span>
              </MaskedLine>
            </h1>

            <div className="mt-6 max-w-xl text-base leading-relaxed text-paper-muted sm:text-lg">
              <MaskedLine delay={0.2}>
                <p>
                  {coreStack.join(' · ')} — arquitetura de sistemas, Docker/CI-CD, testes
                  automatizados e integrações com IA.
                </p>
              </MaskedLine>
            </div>

            {/* Magnetic Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.28, ease: MOTION_EASE }}
              className="mt-9 flex w-full flex-col items-center gap-3.5 sm:w-auto sm:flex-row"
            >
              <Magnetic className="w-full sm:w-auto">
                <Button
                  onClick={() => scrollTo('projetos')}
                  className="w-full justify-center shadow-lg shadow-signal/15 sm:w-auto"
                >
                  Ver projetos
                  <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </Button>
              </Magnetic>

              <Magnetic className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  onClick={() => scrollTo('contato')}
                  className="w-full justify-center bg-ink-raised/50 backdrop-blur-sm sm:w-auto"
                >
                  Falar comigo
                </Button>
              </Magnetic>
            </motion.div>

            {/* Secondary CV Action */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.36, ease: MOTION_EASE }}
              className="mt-6 flex items-center gap-5"
            >
              <motion.button
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2 font-body text-sm text-paper-muted transition-colors hover:text-signal"
              >
                <Download className="h-4 w-4" />
                Baixar currículo
              </motion.button>
            </motion.div>
          </div>

          {/* ================= RIGHT COLUMN: 3D INTERACTIVE LAPTOP ================= */}
          <div className="lg:col-span-6">
            <InteractiveLaptop3D
              mouseX={mouseNormX}
              mouseY={mouseNormY}
              scrollProgress={scrollYProgress}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
