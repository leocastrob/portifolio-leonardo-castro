import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin, MessageSquare, Send, User, Github, Linkedin } from 'lucide-react';
import SectionEyebrow from './ui/SectionEyebrow';
import Button from './ui/Button';
import Panel from './ui/Panel';
import FormField from './ui/FormField';
import Reveal from './ui/Reveal';
import { CONTACT_EMAIL, CONTACT_LOCATION, GITHUB_URL, LINKEDIN_URL } from '../data/contact';
import { MOTION_EASE } from '../lib/motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const temp = document.createElement('textarea');
        temp.value = CONTACT_EMAIL;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const formId = import.meta.env.VITE_FORMSPREE_ID;
    if (!formId) {
      setStatus('error');
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div>
      <Reveal>
        <SectionEyebrow
          index="05"
          label="Contato"
          heading="Vamos conversar sobre seu próximo desafio"
        />
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <Panel className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <FormField
                id="name"
                name="name"
                label="Nome"
                icon={<User className="h-5 w-5" />}
                value={formData.name}
                onChange={handleChange}
                placeholder="Seu nome"
                required
              />

              <FormField
                id="email"
                name="email"
                type="email"
                label="Email"
                icon={<Mail className="h-5 w-5" />}
                value={formData.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                required
              />

              <FormField
                as="textarea"
                id="message"
                name="message"
                label="Mensagem"
                icon={<MessageSquare className="h-5 w-5" />}
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Sua mensagem"
                required
              />

              <Button type="submit" disabled={status === 'loading'} className="w-full justify-center">
                {status === 'loading' ? (
                  'Enviando...'
                ) : (
                  <>
                    <Send className="h-5 w-5" /> Enviar mensagem
                  </>
                )}
              </Button>

              <div aria-live="polite" role="status">
                {status === 'success' && (
                  <p className="text-center text-port-strong">Mensagem enviada com sucesso!</p>
                )}
                {status === 'error' && (
                  <p className="text-center text-red-400">Ocorreu um erro, tente novamente.</p>
                )}
              </div>
            </form>
          </Panel>
        </Reveal>

        <Reveal delay={80}>
          <Panel className="p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-paper">Informações de contato</h3>
            <div className="mt-4 space-y-4">
              <p className="text-paper-muted">
                Estou disponível para oportunidades como desenvolvedor Full Stack e para conversar
                sobre arquitetura, sistemas críticos, CI/CD ou integrações com IA.
              </p>
              <div className="flex items-center gap-2 text-paper-muted">
                <MapPin className="h-5 w-5 shrink-0 text-port-strong" />
                <span>{CONTACT_LOCATION}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-paper-muted">
                <div className="flex min-w-0 items-center gap-2">
                  <Mail className="h-5 w-5 shrink-0 text-signal" />
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="min-w-0 break-all transition-colors hover:text-paper"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Copiar e-mail"
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-xs transition-colors ${
                    copied
                      ? 'border-port/60 bg-port/15 text-port-strong'
                      : 'border-ink-line bg-ink/70 text-paper-muted hover:border-signal/60 hover:text-paper'
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: MOTION_EASE }}
                        className="inline-flex items-center gap-1"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Copiado ✓
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: MOTION_EASE }}
                        className="inline-flex items-center gap-1"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Copiar e-mail
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
              <div className="flex items-center gap-2 text-paper-muted">
                <Github className="h-5 w-5 shrink-0 text-signal" />
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  github.com/leocastrob
                </a>
              </div>
              <div className="flex items-center gap-2 text-paper-muted">
                <Linkedin className="h-5 w-5 shrink-0 text-signal" />
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  linkedin.com/in/leonardo-b-castro
                </a>
              </div>
            </div>
          </Panel>
        </Reveal>
      </div>
    </div>
  );
};

export default Contact;
