import { useEffect, useState } from 'react';
import {
  motion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, Code2, Layers, Sparkles, Terminal } from 'lucide-react';
import { coreStack } from '../../data/skills';
import { MOTION_EASE } from '../../lib/motion';

interface InteractiveLaptop3DProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  scrollProgress: MotionValue<number>;
}

const previewCards = [
  {
    id: 'crm-clinica',
    name: 'CRM de Clínica',
    tag: 'Clínicas · Multi-Tenant',
    accent: 'signal' as const,
    stack: ['Vue 3', 'Prisma', 'PG'],
    metric: '418 testes · PDF & LGPD',
  },
  {
    id: 'sicatpay',
    name: 'Sicatpay',
    tag: 'PIX & Pedágio',
    accent: 'port' as const,
    stack: ['React', 'TypeScript'],
    metric: 'Wizard + RBAC granular',
  },
  {
    id: 'gestor-financeiro',
    name: 'Edge Moto G + IA',
    tag: 'Orquestrador 24/7 (~3W)',
    accent: 'signal' as const,
    stack: ['Fastify', 'IA Multi-Cloud'],
    metric: 'STT/TTS · Visão · 26/26',
  },
  {
    id: 'homelab-distribuido',
    name: 'Homelab Go/Docker',
    tag: '12+ Containers · LAN',
    accent: 'port' as const,
    stack: ['Go', 'Docker', 'Systemd'],
    metric: 'Distroless ~8 MiB RAM',
  },
];

function navigateToProject(projectId: string) {
  const el = document.getElementById(`project-${projectId}`);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.dispatchEvent(
      new CustomEvent('portfolio:highlight-project', { detail: { id: projectId } }),
    );
    return;
  }
  document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
}

function ScreenFeedItem({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="space-y-2 pb-2" aria-hidden={duplicate || undefined}>
      {/* Mini code panel matching Leonardo's real sobre-mim.ts */}
      <div className="rounded-md border border-ink-line/90 bg-ink-raised/90 p-2 text-left font-mono text-[9.5px] leading-relaxed shadow-inner sm:p-2.5 sm:text-[10px]">
        <div className="mb-1 flex items-center justify-between text-[9px] text-paper-muted">
          <span>// sobre-mim.ts</span>
          <span className="text-port-strong">TS</span>
        </div>
        <div>
          <span className="text-port">interface</span>{' '}
          <span className="text-signal">Desenvolvedor</span> {'{'}
        </div>
        <div className="pl-2.5 text-paper/85">
          stack:{' '}
          <span className="text-port-strong">
            [{coreStack.slice(0, 4).map((t) => `'${t}'`).join(', ')}]
          </span>
        </div>
        <div className="pl-2.5 text-paper/85">
          infra:{' '}
          <span className="text-port-strong">['Docker', 'Go', 'Linux', 'Nginx']</span>
        </div>
        <div className="pl-2.5 text-paper/85">
          foco:{' '}
          <span className="text-port-strong">'arquitetura' | 'qualidade' | 'IA'</span>
        </div>
        <div className="pl-2.5 text-paper/85">
          produção: <span className="text-signal-strong">true</span>
        </div>
        <div>{'}'}</div>
      </div>

      {/* Mini clickable live project cards */}
      <div className="grid grid-cols-1 gap-1.5 min-[400px]:grid-cols-2 sm:gap-2">
        {previewCards.map((card) => (
          <button
            key={card.id}
            type="button"
            tabIndex={duplicate ? -1 : 0}
            onClick={() => navigateToProject(card.id)}
            className="group/card flex flex-col rounded-md border border-ink-line/80 bg-ink-raised/80 p-2 text-left transition-colors duration-200 hover:border-signal/60 hover:bg-ink-raised focus-visible:border-signal"
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="font-display text-[11px] font-bold leading-tight text-paper group-hover/card:text-signal-strong">
                {card.name}
              </span>
              <span className="flex shrink-0 items-center gap-1">
                <ArrowUpRight className="h-2.5 w-2.5 text-paper-muted opacity-0 transition-opacity duration-200 group-hover/card:opacity-100" />
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    card.accent === 'signal' ? 'bg-signal' : 'bg-port'
                  }`}
                />
              </span>
            </div>
            <div className="mt-0.5 font-mono text-[8.5px] leading-snug text-paper-muted">
              {card.tag}
            </div>
            <div className="mt-1.5 rounded bg-ink/80 px-1.5 py-0.5 font-mono text-[8.5px] leading-snug text-port-strong">
              › {card.metric}
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {card.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[3px] border border-ink-line bg-ink px-1 py-px font-mono text-[8px] text-paper-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function InteractiveLaptop3D({
  mouseX,
  mouseY,
  scrollProgress,
}: InteractiveLaptop3DProps) {
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    setFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Smooth springs from normalized mouse values [-0.5, 0.5]
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 22, mass: 0.7 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 22, mass: 0.7 });

  // Laptop 3D tilt following cursor
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  // Specular glass glare sliding across screen
  const glareX = useTransform(smoothX, [-0.5, 0.5], [-36, 36]);

  // Scroll-linked parallax & subtle 3D rotation
  const scrollY = useTransform(scrollProgress, [0, 1], [0, -56]);
  const scrollRotateX = useTransform(scrollProgress, [0, 1], [0, 10]);
  const scrollRotateZ = useTransform(scrollProgress, [0, 1], [0, -2.5]);
  const scrollScale = useTransform(scrollProgress, [0, 1], [1, 0.94]);

  // Floating badges parallax at 3 distinct depth layers
  const badge1X = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const badge1Y = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  const badge2X = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const badge2Y = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const badge3X = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const badge3Y = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  return (
    <motion.div
      style={{
        y: scrollY,
        rotateX: scrollRotateX,
        rotateZ: scrollRotateZ,
        scale: scrollScale,
        perspective: 1200,
      }}
      className="relative mx-auto flex w-full max-w-[560px] flex-col items-center justify-center py-6 sm:px-5 sm:py-10"
    >
      {/* Ambient backlight aura behind laptop */}
      <div
        className="pointer-events-none absolute inset-x-8 top-8 h-56 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 40% 50%, rgba(233,138,59,0.22), rgba(73,184,176,0.16) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      {/* Floating Parallax Badge 1 (Top-Left, foreground depth) */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.45, ease: MOTION_EASE }}
        style={finePointer ? { x: badge1X, y: badge1Y } : undefined}
        className="pointer-events-none absolute left-0 top-2 z-30 hidden sm:flex"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center gap-2 rounded-full border border-port/40 bg-ink-raised/90 px-3.5 py-1.5 font-mono text-[11px] text-paper shadow-xl shadow-black/45 backdrop-blur-md"
        >
          <Code2 className="h-3.5 w-3.5 text-port-strong" />
          <span>TS · Node · Vue · React</span>
        </motion.div>
      </motion.div>

      {/* Floating Parallax Badge 2 (Mid-Right, positioned clearly below top bar LIVE pill) */}
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.55, ease: MOTION_EASE }}
        style={finePointer ? { x: badge2X, y: badge2Y } : undefined}
        className="pointer-events-none absolute -right-1 top-[44%] z-30 hidden sm:flex lg:-right-2"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="flex items-center gap-2 rounded-full border border-signal/45 bg-ink-raised/90 px-3.5 py-1.5 font-mono text-[11px] text-paper shadow-xl shadow-black/45 backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-signal shadow-[0_0_8px_#e98a3b]" />
          <span>Full-Stack · CI/CD</span>
        </motion.div>
      </motion.div>

      {/* Floating Parallax Badge 3 (Bottom-Left/Right, closest depth) */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.65, ease: MOTION_EASE }}
        style={finePointer ? { x: badge3X, y: badge3Y } : undefined}
        className="pointer-events-none absolute bottom-5 right-3 z-30 hidden sm:flex sm:bottom-6"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="flex items-center gap-2 rounded-full border border-ink-line bg-ink-raised/90 px-3.5 py-1.5 font-mono text-[11px] text-paper-muted shadow-xl shadow-black/45 backdrop-blur-md"
        >
          <Layers className="h-3.5 w-3.5 text-signal" />
          <span className="text-paper">Arquitetura & IA</span>
        </motion.div>
      </motion.div>

      {/* Continuous Levitation + Mouse 3D Tilt Wrapper */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
        className="w-full"
        style={{ perspective: 1200 }}
      >
        <motion.div
          style={
            finePointer
              ? {
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: 'preserve-3d',
                }
              : { transformStyle: 'preserve-3d' }
          }
          className="relative mx-auto w-full max-w-[460px] will-change-transform"
        >
          {/* ================= LAPTOP LID / SCREEN ================= */}
          <div style={{ perspective: 1200 }}>
            <motion.div
              initial={{ rotateX: -65, opacity: 0.35 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: MOTION_EASE }}
              style={{ transformOrigin: 'bottom center' }}
              className="relative mx-auto w-[92%] rounded-t-[18px] border border-slate-400/25 bg-gradient-to-b from-[#253042] via-[#131a24] to-[#0d121a] p-[8px] pb-[10px] shadow-[0_-2px_20px_rgba(73,184,176,0.08),0_20px_50px_rgba(0,0,0,0.6)] sm:p-[10px] sm:pb-[12px]"
            >
              {/* Metallic top bevel glint */}
              <div
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-paper/45 to-transparent"
                aria-hidden="true"
              />

              {/* Webcam notch & LED */}
              <div className="mb-1.5 flex items-center justify-center gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-[#090d12] ring-1 ring-slate-600/60" />
                <span className="h-1 w-1 rounded-full bg-port/70" />
              </div>

              {/* Inner OLED Display */}
              <div className="laptop-screen-viewport relative h-[215px] w-full overflow-hidden rounded-[9px] border border-ink-line/90 bg-[#070a0f] sm:h-[240px]">
                {/* Window Chrome Topbar */}
                <div className="relative z-20 flex items-center justify-between border-b border-ink-line/70 bg-ink-raised/95 px-2.5 py-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#ff5f56]/85" />
                    <span className="h-2 w-2 rounded-full bg-[#ffbd2e]/85" />
                    <span className="h-2 w-2 rounded-full bg-[#27c93f]/85" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[9.5px] text-paper-muted">
                    <Terminal className="h-2.5 w-2.5 text-signal" />
                    <span className="truncate">leonardo.castro — portfolio</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 rounded-full border border-port/30 bg-port/10 px-1.5 py-px font-mono text-[8.5px] text-port-strong">
                    <Sparkles className="h-2 w-2" />
                    <span>LIVE</span>
                  </div>
                </div>

                {/* Live Infinite Scrolling Screen Feed (smooth CSS hover pause) */}
                <div className="relative h-[calc(100%-26px)] overflow-hidden px-2 pt-2 sm:px-2.5">
                  {/* Top & Bottom Screen Vignettes */}
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-5 bg-gradient-to-b from-[#070a0f] to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-7 bg-gradient-to-t from-[#070a0f] to-transparent"
                    aria-hidden="true"
                  />

                  <div className="laptop-marquee-track">
                    <ScreenFeedItem />
                    <ScreenFeedItem duplicate />
                  </div>
                </div>

                {/* Dynamic Glass Reflection Overlay */}
                <motion.div
                  style={finePointer ? { x: glareX } : undefined}
                  className="pointer-events-none absolute -inset-y-6 -left-16 z-20 w-[65%] rotate-[18deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
                  aria-hidden="true"
                />
              </div>
            </motion.div>
          </div>

          {/* ================= HINGE ================= */}
          <div
            className="relative z-10 mx-auto h-[5px] w-[86%] rounded-b-sm bg-gradient-to-r from-[#0e131b] via-[#3d4c63] to-[#0e131b]"
            aria-hidden="true"
          />

          {/* ================= BASE / KEYBOARD DECK ================= */}
          <div className="relative mx-auto w-full" style={{ perspective: 900 }} aria-hidden="true">
            {/* Angled Top Keyboard Surface */}
            <div
              className="relative mx-auto h-[54px] w-[96%] origin-top rounded-b-xl border-x border-b border-slate-400/20 bg-gradient-to-b from-[#1f2938] via-[#151c27] to-[#0f151e] px-5 pt-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] sm:h-[62px] sm:px-7"
              style={{
                transform: 'rotateX(56deg)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Miniature Backlit Key Rows */}
              <div className="space-y-1 opacity-85">
                <div className="grid grid-cols-12 gap-1">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={`r1-${i}`}
                      className={`h-1.5 rounded-[2px] ${
                        i === 0 ? 'bg-signal/55' : 'bg-[#090d13] ring-1 ring-slate-600/35'
                      }`}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-12 gap-1">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={`r2-${i}`}
                      className={`h-1.5 rounded-[2px] ${
                        i === 11 ? 'bg-port/45' : 'bg-[#090d13] ring-1 ring-slate-600/35'
                      }`}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-10 gap-1">
                  <span className="col-span-2 h-1.5 rounded-[2px] bg-[#090d13] ring-1 ring-slate-600/35" />
                  <span className="col-span-5 h-1.5 rounded-[2px] bg-[#090d13] ring-1 ring-slate-600/35" />
                  <span className="col-span-3 h-1.5 rounded-[2px] bg-[#090d13] ring-1 ring-slate-600/35" />
                </div>
              </div>

              {/* Glass Trackpad */}
              <div className="mx-auto mt-2 h-4 w-24 rounded-sm border border-slate-500/25 bg-[#0c1118]/80 shadow-inner" />
            </div>

            {/* Metallic Aluminum Front Lip */}
            <div className="relative -mt-[22px] h-[11px] w-full rounded-b-[14px] rounded-t-[3px] border-t border-paper/25 bg-gradient-to-r from-[#1a2331] via-[#3a4a62] to-[#1a2331] shadow-[0_14px_30px_rgba(0,0,0,0.65)] sm:-mt-[25px] sm:h-[12px]">
              <div className="mx-auto h-[4px] w-16 rounded-b-full bg-[#0c1118]/85 shadow-inner" />
              <div className="pointer-events-none absolute inset-x-10 bottom-[1px] h-px bg-gradient-to-r from-transparent via-paper/25 to-transparent" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Dynamic Floor Contact Shadow synced to levitation */}
      <motion.div
        animate={{
          scaleX: [1, 0.88, 1],
          opacity: [0.65, 0.4, 0.65],
        }}
        transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none mt-4 h-5 w-[76%] rounded-full bg-black/80 blur-xl"
        aria-hidden="true"
      />

      {/* Mobile-only pills below laptop (includes all 3 badges with flex-wrap) */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:hidden">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-port/40 bg-ink-raised/90 px-3 py-1 font-mono text-[11px] text-paper">
          <Code2 className="h-3 w-3 text-port-strong" />
          TS · Node · Vue · React
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/45 bg-ink-raised/90 px-3 py-1 font-mono text-[11px] text-paper">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          Full-Stack · CI/CD
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-line bg-ink-raised/90 px-3 py-1 font-mono text-[11px] text-paper">
          <Layers className="h-3 w-3 text-signal" />
          Arquitetura & IA
        </span>
      </div>
    </motion.div>
  );
}
