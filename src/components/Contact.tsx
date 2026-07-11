import React, { useState } from 'react';
import { Mail, MessageSquare, Send, User, Github, Linkedin } from 'lucide-react';
import SectionEyebrow from './ui/SectionEyebrow';
import Button from './ui/Button';
import Panel from './ui/Panel';
import FormField from './ui/FormField';
import Reveal from './ui/Reveal';
import { CONTACT_EMAIL } from '../data/contact';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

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
        <SectionEyebrow index="04" label="Contato" />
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
              Estou disponível para oportunidades como desenvolvedor fullstack e para conversar
              sobre arquitetura, integração de sistemas ou projetos técnicos desafiadores.
            </p>
            <div className="flex items-center gap-2 text-paper-muted">
              <Mail className="h-5 w-5 shrink-0 text-signal" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="min-w-0 break-all hover:text-paper">
                {CONTACT_EMAIL}
              </a>
            </div>
            <div className="flex items-center gap-2 text-paper-muted">
              <Github className="h-5 w-5 shrink-0 text-signal" />
              <a
                href="https://github.com/leocastrob"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-paper"
              >
                github.com/leocastrob
              </a>
            </div>
            <div className="flex items-center gap-2 text-paper-muted">
              <Linkedin className="h-5 w-5 shrink-0 text-signal" />
              <a
                href="https://www.linkedin.com/in/leonardo-b-castro/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-paper"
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
