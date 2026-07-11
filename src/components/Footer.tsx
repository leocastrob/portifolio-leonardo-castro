import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/contact';

const Footer = () => {
  return (
    <footer className="border-t border-ink-line bg-ink py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="flex space-x-6">
            <a
              href="https://github.com/leocastrob"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-paper-muted transition-colors hover:text-paper"
            >
              <Github size={24} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/leonardo-b-castro/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-paper-muted transition-colors hover:text-paper"
            >
              <Linkedin size={24} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              aria-label="Enviar e-mail"
              className="text-paper-muted transition-colors hover:text-paper"
            >
              <Mail size={24} aria-hidden="true" />
            </a>
          </div>
          <p className="font-mono text-xs text-paper-muted">
            © {new Date().getFullYear()} Leonardo Castro
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
