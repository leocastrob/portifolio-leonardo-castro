import type { SkillGroup, Principle, EducationItem, CertificationItem } from '../types/skill';

export const coreStack = ['TypeScript', 'Node.js', 'Vue.js', 'React'];

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Front-end',
    items: [
      'Vue.js 3',
      'React',
      'TypeScript',
      'Pinia',
      'TanStack Query',
      'Radix Vue',
      'Zod',
      'TailwindCSS',
      'HTML5 & CSS3',
    ],
  },
  {
    id: 'backend',
    label: 'Back-end & Arquitetura',
    items: [
      'Node.js',
      'Go',
      'Python',
      'Fastify',
      'Express',
      'Prisma ORM',
      'APIs REST',
      'Multi-tenancy',
      'Arquitetura Limpa',
    ],
  },
  {
    id: 'infra',
    label: 'Infra, DevOps & Homelab',
    items: [
      'Docker & Compose',
      'Linux',
      'Nginx',
      'Jenkins (CI/CD)',
      'Systemd & udev',
      'Cloudflare Tunnel',
      'Observabilidade',
      'Edge Android (Termux)',
    ],
  },
  {
    id: 'quality',
    label: 'Qualidade, Testes & Segurança',
    items: [
      'Vitest & Supertest',
      'Vue Test Utils',
      'TDD & BDD',
      'SonarQube',
      'JWT & RBAC',
      'LGPD / Segurança de Apps',
    ],
  },
  {
    id: 'database',
    label: 'Dados & Integrações com IA',
    items: [
      'PostgreSQL',
      'MariaDB / MySQL',
      'NoSQL',
      'Cadeia Multi-Cloud IA',
      'Gemini · NVIDIA NIM · OpenRouter',
      'Tool Calling, Visão & STT/TTS',
    ],
  },
];

export const principles: Principle[] = [
  {
    id: 'contract-first',
    title: 'Contrato antes de código',
    description:
      'Defino o formato dos dados, as fronteiras da arquitetura e o contrato de API antes de implementar, evitando integrações frágeis.',
  },
  {
    id: 'refactor-over-stack',
    title: 'Refatoro em vez de empilhar',
    description:
      'Quando a lógica está confusa, prefiro atacar a causa raiz e manter o código desacoplado a adicionar mais uma camada por cima do problema.',
  },
  {
    id: 'one-system',
    title: 'Front, back e infra são um sistema só',
    description:
      'Uma decisão de interface impacta o back-end, e uma decisão de código impacta o servidor. Penso no sistema inteiro antes de escolher um lado.',
  },
  {
    id: 'quality-first',
    title: 'Qualidade não é etapa final',
    description:
      'Testes automatizados (unitários, integração e E2E), análise estática com SonarQube e práticas de TDD/BDD fazem parte do desenvolvimento, não do pós-deploy.',
  },
  {
    id: 'simple-wins',
    title: 'Simples resolve; complexo demais é insegurança',
    description:
      'Prefiro a solução mais simples e sustentável que resolve o problema real à mais impressionante de se mostrar.',
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'anhanguera-ads',
    institution: 'Anhanguera Educacional',
    course: 'Graduação em Análise e Desenvolvimento de Sistemas',
    period: 'Jan 2025 – Ago 2027',
    highlight: true,
  },
  {
    id: 'senai-python',
    institution: 'SENAI São Paulo',
    course: 'Desenvolvimento em Python',
    period: 'Jan 2025 – Abr 2025',
  },
  {
    id: 'ifrs-gestao',
    institution: 'IFRS — Campus Sertão',
    course: 'Gestão de Projetos de TI & Projeto de Sistemas Web',
    period: 'Set 2024 – Dez 2024',
  },
  {
    id: 'senai-frontend',
    institution: 'SENAI São Paulo',
    course: 'Desenvolvimento Front-end',
    period: 'Ago 2024 – Dez 2024',
  },
  {
    id: 'senai-redes',
    institution: 'SENAI São Paulo',
    course: 'Técnico Integrado em Redes de Sistemas e Telecomunicações',
    period: 'Jul 2018 – Ago 2019',
  },
];

export const certificationsList: CertificationItem[] = [
  {
    id: 'alura-arq-solucoes',
    title: 'Arquitetura de Soluções: papel do arquiteto e pensamento sistêmico',
    issuer: 'Alura',
    issuedAt: 'Dez 2026',
    credentialUrl:
      'https://cursos.alura.com.br/formalCertificate/072bb415-f35d-427b-b2ad-ce6573674ae3',
  },
  {
    id: 'anhanguera-auditoria',
    title: 'Certificação Intermediária em Auditoria e Arquitetura Computacionais',
    issuer: 'Anhanguera Educacional',
    issuedAt: 'Ago 2026',
    credentialUrl: 'https://sada.cogna.com.br',
  },
  {
    id: 'alura-ciclo-monitoramento',
    title: 'Ciclo de vida de aplicações: monitorando, atualizando e evoluindo',
    issuer: 'Alura',
    issuedAt: 'Jul 2026',
    credentialUrl:
      'https://cursos.alura.com.br/certificate/d6e7da51-217c-475d-84b8-f91a3162d0ff',
  },
  {
    id: 'alura-ciclo-implantacao',
    title: 'Ciclo de vida de aplicações: modelando, desenvolvendo e implantando',
    issuer: 'Alura',
    issuedAt: 'Jul 2026',
    credentialUrl:
      'https://cursos.alura.com.br/certificate/cd78c518-3828-4c60-bc9c-c3da7abec155',
  },
  {
    id: 'alura-vue3',
    title: 'Vue 3: entendendo componentes, diretivas e reatividade',
    issuer: 'Alura',
    issuedAt: 'Mai 2026',
    credentialUrl:
      'https://cursos.alura.com.br/certificate/b13c64ad-69a8-4e6f-8be8-1c1d0cd6422d',
  },
  {
    id: 'microsoft-ai-900',
    title: 'Microsoft AI-900 — Implantação de Serviços de IA em Nuvem',
    issuer: 'SENAI São Paulo',
    issuedAt: 'Ago 2024',
    credentialUrl:
      'https://www.sp.senai.br/consulta-certificado?qrcode=30224293535/14691065',
  },
  {
    id: 'microsoft-pl-900',
    title: 'Microsoft PL-900 — Power Platform Fundamentals',
    issuer: 'SENAI São Paulo',
    issuedAt: 'Ago 2024',
    credentialUrl:
      'https://www.sp.senai.br/consulta-certificado?qrcode=30224293509/14690983',
  },
];
