import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrolled } from '../hooks/useScrolled';

const menuItems = [
  { href: '#home', label: 'Início' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrolled();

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

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="relative rounded-sm px-3 py-2 font-body text-sm font-medium text-paper-muted transition-colors after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-300 hover:text-paper hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex items-center justify-center rounded-sm p-2 text-paper-muted hover:bg-ink-raised hover:text-paper"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`grid md:hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded-sm px-3 py-2 font-body text-base font-medium text-paper-muted hover:text-paper"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
