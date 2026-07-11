import { useState } from 'react';
import { ChevronDown, Github } from 'lucide-react';
import SectionEyebrow from './ui/SectionEyebrow';
import ModuleCard from './ui/ModuleCard';
import Badge from './ui/Badge';
import Reveal from './ui/Reveal';
import { featuredProjects, earlyProjects } from '../data/projects';

const Projects = () => {
  const [showEarly, setShowEarly] = useState(false);

  return (
    <div>
      <Reveal>
        <SectionEyebrow index="01" label="Projetos em destaque" />
      </Reveal>

      <div className="space-y-8">
        {featuredProjects.map((project, index) => (
          <Reveal key={project.id} delay={Math.min(index, 3) * 80}>
            <ModuleCard project={project} />
          </Reveal>
        ))}
      </div>

      <div className="mt-14 border-t border-ink-line pt-8">
        <button
          onClick={() => setShowEarly(!showEarly)}
          className="flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-paper-muted hover:text-paper"
          aria-expanded={showEarly}
        >
          <ChevronDown
            className={`h-4 w-4 shrink-0 transition-transform ${showEarly ? 'rotate-180' : ''}`}
          />
          <span className="text-left">
            Primeiros projetos<span className="hidden sm:inline"> — ponto de partida, não destaque</span>
          </span>
        </button>

        {showEarly && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {earlyProjects.map((project) => (
              <div key={project.id} className="rounded-sm border border-ink-line bg-ink-raised/60 overflow-hidden">
                <div className="aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-display font-bold text-paper">{project.title}</h4>
                  <p className="mt-1 text-sm text-paper-muted">{project.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                  {project.links.repo && (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex items-center gap-2 text-sm text-paper-muted hover:text-signal"
                    >
                      <Github className="h-4 w-4" />
                      Código
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
