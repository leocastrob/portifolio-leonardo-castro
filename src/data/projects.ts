import type { FeaturedProject, EarlyProject } from '../types/project';
import imgPizzaria from '../midias/img-pizzaria.jpg';
import imgCalculadora from '../midias/img-calculadora.jpg';
import imgListaDeTarefas from '../midias/img-lista-de-tarefas.jpg';

// Projetos em destaque: sistemas reais, analisados diretamente no código-fonte.
//
// Sicatpay, SAT e IVA são projetos profissionais (código proprietário de empresa
// do setor de infraestrutura rodoviária) — descritos em alto nível, sem nome de
// endpoint, IP, ou detalhe de infraestrutura interna. Gestor Financeiro é projeto
// pessoal, com repositório público.
export const featuredProjects: FeaturedProject[] = [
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
    result: 'Sistema em produção, com pipeline de CI/CD containerizado (Docker) e deploy automatizado.',
    stack: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS'],
    links: {
      note: 'Projeto profissional — código proprietário, posso detalhar a arquitetura em entrevista.',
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
      note: 'Projeto profissional — código proprietário, posso detalhar a arquitetura em entrevista.',
    },
  },
  {
    id: 'gestor-financeiro',
    kind: 'Gestão financeira pessoal via WhatsApp',
    title: 'Gestor Financeiro',
    context: 'personal',
    tagline:
      'Bot de WhatsApp que categoriza gastos automaticamente, com painel web pra acompanhar — rodando de verdade no meu celular Android de entrada.',
    challenge:
      'Construir um sistema completo (bot, API e painel) simples o bastante pra rodar num Moto G antigo, sem servidor pago e sem exigir senha do usuário.',
    architecture: [
      'API em Fastify + MySQL, com bot de WhatsApp integrado como plugin, disparando categorização automática por regra.',
      'Login sem senha via PIN de 6 dígitos enviado por WhatsApp, com expiração, limite de tentativa e bloqueio — tudo resolvido em memória, sem estado extra no banco.',
      'Lógica de categorização extraída do plugin do WhatsApp para um módulo isolado e testável.',
      'Build feito localmente e só o resultado final copiado para o celular — o ambiente do celular não compila o bundle, só serve o app e roda a API.',
    ],
    role: 'Projeto solo — arquitetei e implementei API, bot, banco de dados e frontend.',
    result: '26 de 26 testes automatizados passando, em uso pessoal real no próprio celular do autor.',
    stack: ['Vue.js', 'Node.js', 'Fastify', 'MySQL'],
    links: {
      repo: 'https://github.com/leocastrob/gestor-financeiro-web',
      extra: [{ label: 'Repositório da API', href: 'https://github.com/leocastrob/gestor-financeiro-api' }],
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
      note: 'Projeto profissional em andamento — código proprietário, posso detalhar em entrevista.',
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
    stack: [],
    links: {},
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
