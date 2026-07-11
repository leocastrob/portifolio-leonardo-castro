import type { ReactNode } from 'react';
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

export default function ModuleCard({ project }: ModuleCardProps) {
  return (
    <article className="relative rounded-sm border border-ink-line bg-ink-raised p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-port/50 sm:p-8">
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
        {project.status && (
          <Badge variant="default">{project.status}</Badge>
        )}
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
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-signal hover:text-signal-strong"
            >
              Repositório
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-signal hover:text-signal-strong"
            >
              Ver ao vivo
            </a>
          )}
          {project.links.extra?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-signal hover:text-signal-strong"
            >
              {link.label}
            </a>
          ))}
          {project.links.note && (
            <span className="text-paper-muted italic">{project.links.note}</span>
          )}
        </div>
      )}
    </article>
  );
}
