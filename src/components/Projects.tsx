import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Github } from 'lucide-react';
import SectionEyebrow from './ui/SectionEyebrow';
import ModuleCard from './ui/ModuleCard';
import Badge from './ui/Badge';
import Reveal from './ui/Reveal';
import { featuredProjects, earlyProjects } from '../data/projects';
import { MOTION_EASE } from '../lib/motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: MOTION_EASE,
    },
  },
};

const Projects = () => {
  const [showEarly, setShowEarly] = useState(false);

  return (
    <div>
      <Reveal>
        <SectionEyebrow index="01" label="Projetos em destaque" />
      </Reveal>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="space-y-8"
      >
        {featuredProjects.map((project) => (
          <motion.div key={project.id} variants={cardVariants}>
            <ModuleCard project={project} />
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-14 border-t border-ink-line pt-8">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowEarly(!showEarly)}
          className="flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-paper-muted transition-colors hover:text-paper"
          aria-expanded={showEarly}
        >
          <ChevronDown
            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
              showEarly ? 'rotate-180' : ''
            }`}
          />
          <span className="text-left">
            Primeiros projetos
            <span className="hidden sm:inline"> — ponto de partida, não destaque</span>
          </span>
        </motion.button>

        <AnimatePresence>
          {showEarly && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {earlyProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  className="group overflow-hidden rounded-sm border border-ink-line bg-ink-raised/60 transition-colors hover:border-port/50 hover:shadow-xl hover:shadow-black/35"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover brightness-[0.88] transition-all duration-300 group-hover:scale-105 group-hover:brightness-100"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-raised/90 via-ink-raised/25 to-transparent"
                      aria-hidden="true"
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
                      <motion.a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        className="mt-3 inline-flex items-center gap-2 text-sm text-paper-muted transition-colors hover:text-signal"
                      >
                        <Github className="h-4 w-4" />
                        Código
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Projects;
