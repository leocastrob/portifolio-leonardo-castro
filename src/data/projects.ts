import type { FeaturedProject, EarlyProject } from '../types/project';
import imgPizzaria from '../midias/img-pizzaria.jpg';
import imgCalculadora from '../midias/img-calculadora.jpg';
import imgListaDeTarefas from '../midias/img-lista-de-tarefas.jpg';

// Projetos em destaque: sistemas reais, analisados diretamente no código-fonte.
//
// Sicatpay, SAT e IVA são projetos profissionais (código proprietário de empresa
// do setor de infraestrutura rodoviária) — descritos em alto nível, sem nome de
// endpoint, IP ou detalhe de infraestrutura interna.
// CRM de Clínica, Gestor Financeiro e Homelab Distribuído são projetos autorais, descritos
// sem expor IPs locais, portas, domínios privados ou credenciais.
export const featuredProjects: FeaturedProject[] = [
  {
    id: 'crm-clinica',
    kind: 'CRM Full-Stack Multi-Tenant · Gestão Clínica',
    title: 'CRM para Gestão de Clínicas',
    context: 'personal',
    status: 'MVP validado · 418 testes',
    tagline:
      'CRM completo para clínicas e consultórios de psicologia — fechando o ciclo diário inteiro: Agendar → Atender → Registrar Evolução → Cobrar e Emitir Recibo em PDF.',
    challenge:
      'Projetar uma plataforma multi-tenant para dados clínicos sensíveis (LGPD/CFP) com isolamento estrito por clínica, prevenção de concorrência financeira e comunicação prática com pacientes sem atrito de portal com senha.',
    architecture: [
      'Multi-tenancy por clinicaId extraído exclusivamente do JWT autenticado (retornando 404 fora do escopo para impedir enumeração entre clínicas), com rotação de refresh token, lockout após 5 falhas e deduplicação de refresh em 401.',
      'Backend em camadas (Routes → Controllers → Services puros → Repositories Prisma/PostgreSQL 16) com constraints únicas contra duplicidade de cobrança e colisão de numeração de recibos, preservando histórico clínico/financeiro sem exclusão física.',
      'Módulos completos: Agenda Semanal (grade flexível + fluxo de status), Prontuário Eletrônico restrito ao psicólogo responsável, CPF com dígito verificador/máscara LGPD, Financeiro com cobrança automática e geração de Prontuário/Recibo em PDF sob demanda em memória (pdfkit).',
      'WhatsApp Assistido (1 clique, custo zero): lembretes de sessão/telemedicina, cobrança de pendências com chave Pix da clínica e envio rápido de recibos sem nunca incluir conteúdo clínico nas mensagens.',
    ],
    role: 'Arquiteto e desenvolvedor solo — modelei banco multi-tenant, API REST, SPA em Vue 3 + Radix Vue + Zod, stack Docker Compose unificada (Nginx + Node + PostgreSQL) e cobertura de testes.',
    result:
      '418 testes automatizados passando em 67 suítes (208 no backend com Vitest + Supertest e 210 no frontend com Vue Test Utils), rodando em stack Docker containerizada pronta para produção.',
    stack: [
      'Vue.js 3',
      'TypeScript',
      'Pinia',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Prisma ORM',
      'PostgreSQL',
      'Docker',
      'Nginx',
    ],
    links: {
      note: 'Arquitetura full-stack em dois repositórios independentes (API REST + SPA) — demonstração técnica disponível sob consulta.',
    },
  },
  {
    id: 'sicatpay',
    kind: 'Sistema de pagamento de pedágio',
    title: 'Sicatpay',
    context: 'professional',
    tagline:
      'Frontend de um sistema de pagamento de débitos de pedágio via PIX e cartão, com painel administrativo completo para operação rodoviária.',
    challenge:
      'Sustentar dois domínios de usuário (comum e administrador) com controle de acesso granular, múltiplos métodos de pagamento e consistência de dado financeiro, em um sistema real de operação rodoviária.',
    architecture: [
      'Camada de serviços dedicada por domínio (pagamentos, veículos, carteira, concessões) — nenhuma chamada HTTP direta em componente.',
      'Controle de acesso baseado em papel com dezenas de permissões granulares, cobrindo desde dashboard até gestão de câmeras e pórticos.',
      'Fluxo de pagamento modelado como máquina de estados (wizard), com cache de sessão e expiração automática.',
      'Estado de servidor via TanStack Query, com polling de status de pagamento assíncrono.',
    ],
    role: 'Autor da maior parte do código do projeto, atuando na estrutura de contexts/serviços, no fluxo de pagamento e na padronização de UI e temas.',
    result:
      'Sistema em produção, com pipeline de CI/CD containerizado (Docker) e deploy automatizado.',
    stack: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'Docker'],
    links: {
      note: 'Projeto profissional — código proprietário, posso detalhar a arquitetura em entrevista.',
    },
  },
  {
    id: 'gestor-financeiro',
    kind: 'Edge Server Android (Moto G6 Plus) · Bot WhatsApp & IA Multi-Cloud',
    title: 'Gestor Financeiro & Super Assistente IA',
    context: 'personal',
    status: 'Em uso 24/7',
    tagline:
      'Orquestrador 24/7 rodando em um Moto G6 Plus (~3W, nobreak nativo por bateria): controle financeiro, leitura de cupons por visão, áudio (STT/TTS) e agente administrativo com memória persistente via WhatsApp.',
    challenge:
      'Transformar um smartphone Android de entrada (4 GB RAM) em um servidor edge confiável 24/7 (~35 MB RAM no bot), imune a indisponibilidade de um único provedor de IA e seguro para ações administrativas remotas.',
    architecture: [
      'API Fastify 5 + MariaDB + painel Vue 3 + bot WhatsApp (Baileys), com login sem senha via PIN de 6 dígitos em memória e acesso externo protegido via túnel zero-trust sem abrir portas no roteador.',
      'Cadeia Multi-Cloud de IA intercalada (Google Gemini → NVIDIA NIM → OpenRouter) com circuit-breaker de saúde por modelo, tradutor próprio de tool-calling/visão (zero dependências extras) e roteamento automático de imagens apenas para modelos multimodais.',
      'Agente estilo Hermes com memória persistente e regras do usuário no MariaDB, transcrição de áudio (STT), resposta por voz (TTS), leitura de comprovantes/cupons e trava de confirmação obrigatória para ações críticas.',
      'Gateway de webhooks recebendo eventos do servidor homelab direto no WhatsApp, com build feito localmente e entrega apenas do artefato final ao dispositivo.',
    ],
    role: 'Projeto solo — arquitetei API, cadeia multi-cloud de IA, ferramentas de automação, painel web e operação 24/7 no dispositivo.',
    result:
      '26 de 26 testes automatizados passando, operando 24/7 em uso pessoal real com consumo elétrico de ~3W e footprint enxuto de ~35 MB de RAM no agente.',
    stack: [
      'Node.js',
      'Fastify',
      'Vue.js',
      'MariaDB',
      'IA Multi-Cloud',
      'Linux/Termux',
      'Cloudflare Tunnel',
    ],
    links: {
      repo: 'https://github.com/leocastrob/gestor-financeiro-web',
      extra: [
        { label: 'Repositório da API', href: 'https://github.com/leocastrob/gestor-financeiro-api' },
      ],
    },
  },
  {
    id: 'homelab-distribuido',
    kind: 'Infraestrutura Self-Hosted · Docker, Go & Automação com IA',
    title: 'Homelab Distribuído & Automação em Go',
    context: 'personal',
    status: 'Em operação 24/7',
    tagline:
      'Infraestrutura pessoal em dois nós (Mini PC Linux 100% restrito à LAN + Edge Android 24/7) com 12+ containers residentes, microserviços próprios em Go (distroless) e painel de observabilidade em tempo real.',
    challenge:
      'Orquestrar serviços de mídia (Jellyfin), galeria de fotos com ML (Immich), indexação, observabilidade e automação em hardware modesto (8 GB RAM + SSD/HD externo), garantindo integridade dos dados e baixo consumo de memória.',
    architecture: [
      'Microserviços próprios reescritos em Go (agente de automação e ponte de indexação em imagem distroless de ~16 MB consumindo ~8 MiB de RAM) + painel unificado Glance em Go com proxy Docker estritamente somente leitura.',
      'Trava de integridade de armazenamento via systemd + udev: em desconexão do disco externo, a stack Docker é pausada automaticamente e religada após remontagem segura, evitando gravação acidental no SSD.',
      'Armazenamento com hardlinks (zero duplicação em disco) + containers efêmeros agendados via systemd timers (limpeza, regras de qualidade e ML semanal do Immich sob demanda), economizando centenas de MB de RAM em repouso.',
      'Pipeline orientado a eventos com webhooks, classificação inteligente via cadeia Multi-Cloud de IA, watchdogs de rede/serviços e laboratório standalone de benchmark de LLMs (openrouter-lab).',
    ],
    role: 'Arquiteto e administrador completo da infraestrutura: compose versionado em Git, microserviços em Go, resiliência Linux/systemd, backups automatizados e documentação operacional.',
    result:
      'Infraestrutura 100% versionada em Git rodando de forma isolada na rede local, com redução drástica de consumo de RAM após migração de componentes críticos para Go e jobs sob demanda.',
    stack: [
      'Go',
      'Docker',
      'Linux',
      'Systemd/udev',
      'Python',
      'Observabilidade',
      'IA Multi-Cloud',
    ],
    links: {
      note: 'Infraestrutura privada isolada em rede local — arquitetura compartilhada em alto nível preservando a segurança dos servidores.',
    },
  },
  {
    id: 'sat',
    kind: 'Painel de monitoramento de equipamentos',
    title: 'SAT',
    context: 'professional',
    tagline:
      'Painel de monitoramento de equipamentos de pedágio (pórticos, câmeras, passagens de veículo), migrado de React para Vue 3 durante o projeto.',
    challenge:
      'Migrar um painel já em produção de React para Vue 3 sem perder cobertura de tela, enquanto duas fontes de dado distintas ainda coexistiam.',
    architecture: [
      'Composables organizados por domínio (equipamentos, passagens, métricas, regras de negócio), com Pinia para estado global.',
      'Validação de regra de negócio delegada a uma function isolada, com resultado tipado em violações de erro/aviso/informação.',
      'Troca de layout completo entre tabela e cartão conforme o tamanho de tela, não apenas ajuste de CSS.',
      'Documentação interna própria mapeando o que o frontend consome da API, incluindo pendências conhecidas.',
    ],
    role: 'Parte da equipe responsável pela migração de React para Vue 3, incluindo composables de regra de negócio e telas de monitoramento/configuração.',
    result: 'Migração concluída e documentada internamente, com o painel em produção.',
    stack: ['Vue.js', 'TypeScript', 'Pinia'],
    links: {
      note: 'Código proprietário.',
    },
  },
  {
    id: 'iva',
    kind: 'Monitoramento de incidentes por vídeo',
    title: 'IVA',
    context: 'professional',
    status: 'Em desenvolvimento',
    tagline:
      'Portal de monitoramento de incidentes rodoviários por câmera — mosaico de vídeo ao vivo, dashboard e relatórios —, com um segundo produto de gestão de fila no mesmo código.',
    challenge:
      'Modernizar tela por tela um sistema legado (duas bibliotecas de UI concorrentes no mesmo app) para um design system novo, sem parar a operação nem quebrar tela em produção.',
    architecture: [
      'Design system próprio sendo introduzido tela a tela, convivendo com o legado até a migração completa.',
      'Dois produtos (monitoramento de incidentes e gestão de fila) no mesmo código-fonte, alternados por variável de ambiente.',
      'Múltiplos ambientes de build para diferentes clientes e órgãos, incluindo perfil específico para órgão regulador.',
    ],
    role: 'Contribuo em conjunto com a equipe na migração de telas para o novo design system e em correções de fluxo de eventos e monitoramento.',
    stack: ['Vue.js', 'JavaScript'],
    links: {
      note: 'Em andamento — código proprietário.',
    },
  },
  {
    id: 'ong-estoque',
    kind: 'Gestão de inventário',
    title: 'ONG-Estoque',
    context: 'personal',
    tagline:
      'Sistema completo de gestão de inventário — lógica de backend e componentes de frontend desenhados juntos, não em paralelo.',
    challenge:
      'Modelar corretamente o que acontece por trás da tela: controle de itens, movimentação de estoque e histórico, não apenas exibir dado.',
    architecture: [
      'Modelo de dados de estoque desenhado para registrar movimentação, não só o saldo atual.',
      'Contrato entre frontend e backend definido antes da implementação, para evitar integração "que funciona mas ninguém sabe por quê".',
    ],
    role: 'Desenvolvimento do sistema completo de gestão de inventário, da lógica de backend aos componentes de frontend.',
    result:
      'Modelo de estoque com rastreabilidade completa de movimentações e contrato de API validado ponta a ponta entre backend e frontend.',
    stack: ['TypeScript', 'API REST', 'SQL', 'Full-Stack'],
    links: {
      note: 'Projeto pessoal em evolução — modelagem e arquitetura disponíveis para detalhamento técnico.',
    },
  },
];

// Primeiros projetos: mantidos como prova de evolução, não como destaque.
export const earlyProjects: EarlyProject[] = [
  {
    id: 'pizzaria-online',
    title: 'Pizzaria Online',
    description:
      'Site de pizzaria com seleção de pizzas de tamanhos diferentes, carrinho e cálculo dinâmico de subtotal e descontos.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: imgPizzaria,
    links: {
      repo: 'https://github.com/leocastrob/pizzaria.git',
    },
  },
  {
    id: 'calculadora-motorista',
    title: 'Calculadora de Motorista de App',
    description:
      'Calculadora de lucro para motoristas de app: estima ganhos, despesas e lucro líquido a partir de consumo do carro, preço do combustível e quilometragem rodada.',
    technologies: ['React', 'TypeScript', 'TailwindCSS'],
    image: imgCalculadora,
    links: {
      repo: 'https://github.com/leocastrob/Calculadoramotoristadeapp.git',
    },
  },
  {
    id: 'lista-de-tarefas',
    title: 'Lista de Tarefas',
    description:
      'To-do list com persistência via localStorage: adicionar, concluir, excluir e filtrar tarefas, com modo claro/escuro e hooks customizados.',
    technologies: ['React', 'TypeScript', 'TailwindCSS'],
    image: imgListaDeTarefas,
    links: {
      repo: 'https://github.com/leocastrob/listadetarefas',
    },
  },
];
