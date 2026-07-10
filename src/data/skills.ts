import type { SkillGroup, Principle } from '../types/skill';

export const coreStack = ['Vue.js', 'React', 'TypeScript', 'PHP'];

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Front-end',
    items: [
      'Vue.js',
      'React',
      'TypeScript',
      'Pinia',
      'TanStack Query',
      'TailwindCSS',
      'HTML',
      'CSS',
      'JavaScript',
    ],
  },
  {
    id: 'backend',
    label: 'Back-end',
    items: ['PHP', 'Node.js', 'Fastify', 'Python', 'Express', 'API REST'],
  },
  {
    id: 'database',
    label: 'Dados',
    items: ['SQL', 'NoSQL'],
  },
  {
    id: 'tools',
    label: 'Ferramentas',
    items: ['Git', 'GitHub', 'Docker', 'VS Code', 'Figma'],
  },
  {
    id: 'certifications',
    label: 'Certificações',
    items: ['Microsoft AI-900', 'Microsoft PL-900'],
  },
];

export const principles: Principle[] = [
  {
    id: 'contract-first',
    title: 'Contrato antes de código',
    description:
      'Definir o formato dos dados e o contrato de API antes de implementar evita integração que "funciona, mas ninguém sabe por quê".',
  },
  {
    id: 'refactor-over-stack',
    title: 'Refatorar em vez de empilhar',
    description:
      'Quando a lógica está confusa, prefiro corrigir a causa raiz a adicionar mais uma camada por cima dela.',
  },
  {
    id: 'one-system',
    title: 'Front e back são um sistema só',
    description:
      'Uma decisão de interface afeta o banco de dados, e vice-versa. Penso nos dois lados antes de escolher um.',
  },
  {
    id: 'simple-wins',
    title: 'Simples resolve; complexo demais é insegurança',
    description:
      'Prefiro a solução mais simples que resolve o problema real à mais impressionante de se mostrar.',
  },
];
