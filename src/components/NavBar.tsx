import { useEffect, useRef, useState } from 'react';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';

const menuItems = [
  { href: '#home', id: 'home', label: 'Início' },
  { href: '#projetos', id: 'projetos', label: 'Projetos' },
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
    <nav
      className={`fixed z-50 w-full backdrop-blur-sm transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'border-b border-ink-line bg-ink/95 shadow-lg shadow-black/20'
          : 'border-b border-transparent bg-ink/40'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <span className="font-display text-lg font-bold text-paper">
            Leonardo <span className="text-signal">Castro</span>
          </span>

          <div className="hidden items-center gap-4 md:flex">
            <div className="flex items-baseline space-x-4">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`relative rounded-sm px-3 py-2 font-body text-sm font-medium transition-colors after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:origin-left after:bg-signal after:transition-transform after:duration-300 hover:text-paper hover:after:scale-x-100 ${
                    active === item.id
                      ? 'text-paper after:scale-x-100'
                      : 'text-paper-muted after:scale-x-0'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <span className="h-4 w-px bg-ink-line" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-sm p-2 text-paper-muted transition-colors hover:text-paper"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              ref={toggleRef}
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm p-2.5 text-paper-muted hover:bg-ink-raised hover:text-paper"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid border-b border-ink-line bg-ink md:hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0 border-transparent'
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-[44px] items-center rounded-sm px-3 py-2 font-body text-base font-medium text-paper-muted hover:text-paper"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex gap-2 px-3 pb-1 pt-2">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm text-paper-muted hover:text-paper"
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
