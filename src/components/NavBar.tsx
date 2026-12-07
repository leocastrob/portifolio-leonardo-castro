import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';
import { MOTION_EASE } from '../lib/motion';

const menuItems = [
  { href: '#home', id: 'home', label: 'Início' },
  { href: '#projetos', id: 'projetos', label: 'Projetos' },
  { href: '#experiencia', id: 'experiencia', label: 'Experiência' },
  { href: '#sobre', id: 'sobre', label: 'Sobre' },
  { href: '#contato', id: 'contato', label: 'Contato' },
];

const sectionIds = menuItems.map((item) => item.id);

const socialLinks = [
  { href: 'https://github.com/leocastrob', label: 'GitHub', icon: Github },
  { href: 'https://www.linkedin.com/in/leonardo-b-castro/', label: 'LinkedIn', icon: Linkedin },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Navegação principal"
        className={`pointer-events-auto mx-auto max-w-4xl rounded-full border backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'border-ink-line/90 bg-ink/80 shadow-xl shadow-black/35'
            : 'border-ink-line/60 bg-ink/60 shadow-lg shadow-black/20'
        }`}
      >
        <div className="flex h-13 items-center justify-between px-4 py-2 sm:px-5">
          <a
            href="#home"
            className="font-display text-base font-bold tracking-tight text-paper sm:text-lg"
          >
            Leonardo <span className="text-signal">Castro</span>
          </a>

          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-1">
              {menuItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-full px-3.5 py-1.5 font-body text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-paper' : 'text-paper-muted hover:text-paper'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-signal/35 bg-signal/15 shadow-sm shadow-signal/10"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>

            <span className="h-4 w-px bg-ink-line" aria-hidden="true" />

            <div className="flex items-center gap-1">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <motion.a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  className="rounded-full p-2 text-paper-muted transition-colors hover:bg-ink-raised/80 hover:text-paper"
                >
                  <Icon size={17} aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              ref={toggleRef}
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-paper-muted transition-colors hover:bg-ink-raised/80 hover:text-paper"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="pointer-events-auto mx-auto mt-2 max-w-4xl overflow-hidden rounded-2xl border border-ink-line/80 bg-ink/90 p-3 shadow-2xl shadow-black/40 backdrop-blur-md md:hidden"
          >
            <div className="space-y-1">
              {menuItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`relative flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2 font-body text-base font-medium transition-colors ${
                      isActive
                        ? 'border border-signal/35 bg-signal/15 text-paper'
                        : 'text-paper-muted hover:bg-ink-raised/60 hover:text-paper'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
              <div className="flex items-center gap-2 border-t border-ink-line/60 px-2 pt-2">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-paper-muted transition-colors hover:bg-ink-raised/80 hover:text-paper"
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
