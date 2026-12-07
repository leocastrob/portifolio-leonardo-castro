import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import type { FeaturedProject } from '../../types/project';
import Badge from './Badge';

interface ModuleCardProps {
  project: FeaturedProject;
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 font-mono text-[0.7rem] uppercase tracking-[0.15em] text-port-strong">
        {label}
      </div>
      {children}
    </div>
  );
}

const MAX_TILT = 8;

export default function ModuleCard({ project }: ModuleCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [highlighted, setHighlighted] = useState(false);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const liftRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24, mass: 0.6 });
  const y = useSpring(liftRaw, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    setCanTilt(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanTilt(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let timeoutId: number | undefined;
    const onHighlight = (e: Event) => {
      const detail = (e as CustomEvent<{ id?: string }>).detail;
      if (detail?.id !== project.id) return;
      setHighlighted(true);
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => setHighlighted(false), 1800);
    };
    window.addEventListener('portfolio:highlight-project', onHighlight);
    return () => {
      window.removeEventListener('portfolio:highlight-project', onHighlight);
      window.clearTimeout(timeoutId);
    };
  }, [project.id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateYRaw.set(px * (MAX_TILT * 2));
    rotateXRaw.set(-py * (MAX_TILT * 2));
    liftRaw.set(-6);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    liftRaw.set(0);
  };

  return (
    <div id={`project-${project.id}`} className="scroll-mt-28" style={{ perspective: 1200 }}>
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          canTilt
            ? { rotateX, rotateY, y, transformStyle: 'preserve-3d' }
            : undefined
        }
        className={`relative rounded-sm border bg-ink-raised p-6 transition-[border-color,box-shadow] duration-500 hover:border-port/50 hover:shadow-2xl hover:shadow-black/40 sm:p-8 ${
          highlighted
            ? 'border-signal ring-2 ring-signal/40 shadow-[0_0_32px_rgba(233,138,59,0.22)]'
            : 'border-ink-line'
        }`}
      >
        <span
          className="absolute -left-[30px] top-9 h-2.5 w-2.5 rounded-full border-2 border-port bg-ink sm:-left-[62px]"
          aria-hidden="true"
        />
        <div className="mb-1 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-port-strong">
          <span>{project.kind}</span>
          <span className="text-ink-line">·</span>
          <span className="text-paper-muted">
            {project.context === 'professional' ? 'Projeto profissional' : 'Projeto pessoal'}
          </span>
          {project.status && <Badge variant="default">{project.status}</Badge>}
        </div>
        <h3 className="font-display text-2xl font-bold text-paper sm:text-3xl">{project.title}</h3>
        <p className="mt-2 max-w-2xl text-paper-muted">{project.tagline}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="space-y-6">
            <Field label="Desafio técnico">
              <p className="text-sm leading-relaxed text-paper/90">{project.challenge}</p>
            </Field>
            <Field label="Meu papel">
              <p className="text-sm leading-relaxed text-paper/90">{project.role}</p>
            </Field>
          </div>
          <div className="space-y-6">
            <Field label="Arquitetura">
              <ul className="space-y-1.5 text-sm leading-relaxed text-paper/90">
                {project.architecture.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-signal">›</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Field>
            {project.result && (
              <Field label="Resultado">
                <p className="text-sm leading-relaxed text-paper/90">{project.result}</p>
              </Field>
            )}
          </div>
        </div>

        {project.stack.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="port">
                {tech}
              </Badge>
            ))}
          </div>
        )}

        {(project.links.repo ||
          project.links.live ||
          project.links.note ||
          (project.links.extra && project.links.extra.length > 0)) && (
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            {project.links.repo && (
              <motion.a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 rounded-sm border border-signal/35 bg-signal/10 px-3 py-1.5 font-medium text-signal transition-colors hover:border-signal hover:text-signal-strong"
              >
                <Github className="h-4 w-4" />
                Repositório
              </motion.a>
            )}
            {project.links.live && (
              <motion.a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 rounded-sm border border-port/40 bg-port/10 px-3 py-1.5 font-medium text-port-strong transition-colors hover:border-port"
              >
                Ver ao vivo
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            )}
            {project.links.extra?.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 rounded-sm border border-ink-line px-3 py-1.5 text-signal transition-colors hover:border-signal/60 hover:text-signal-strong"
              >
                <Github className="h-4 w-4" />
                {link.label}
              </motion.a>
            ))}
            {project.links.note && (
              <span className="italic text-paper-muted">{project.links.note}</span>
            )}
          </div>
        )}
      </motion.article>
    </div>
  );
}
