# Portfólio — Leonardo Castro

Portfólio pessoal desenvolvido em **React, TypeScript, Tailwind CSS e Framer Motion**, apresentando projetos reais em produção, arquitetura de sistemas, trajetória profissional e currículo PDF integrado.

🌐 **Online:** https://portifolio-leonardo-castro.vercel.app/

---

## Destaques técnicos

- **Acessibilidade e Performance de Motion:** envolvido por `<MotionConfig reducedMotion="user">`, com animações baseadas exclusivamente em propriedades aceleradas por GPU (`transform`, `opacity`) e `overflow-x: clip` sem quebra de `position: sticky`.
- **Navbar Flutuante estilo Pill:** barra fixa com frosted-glass (`backdrop-blur-md`) e indicador ativo deslizante via `layoutId="activeNav"` sincronizado por `IntersectionObserver`.
- **Hero Split-Screen com Notebook 3D Interativo:** entrada imediata com *masked typography reveal*, botões com micro-interação magnética, glow de fundo reativo ao cursor (`useMotionValue` + `useSpring`, sem re-renders) e mockup de notebook em CSS 3D com abertura animada, parallax por mouse/scroll e feed interno clicável com pausa suave no hover.
- **Experiência em Scrollytelling:** layout desktop em 2 colunas com painel editorial `sticky`, barras visuais de foco da atuação, indicadores clicáveis e timeline vertical limpa no mobile.
- **Cards de Projetos com 3D Tilt:** entrada escalonada (`staggerChildren`), inclinação 3D condicionada a `pointer: fine` e micro-interações em botões e badges.
- **Currículo em PDF atualizado:** geração padronizada em A4 (2 páginas) disponível para download direto na interface.

## Stack

- **Core:** React 18 · TypeScript 5 · Vite 5
- **Estilização & Motion:** Tailwind CSS 3 · Framer Motion · Lucide React · Fontes self-hosted (`Archivo`, `IBM Plex Sans`, `JetBrains Mono`)
- **Qualidade:** Vitest · Testing Library · ESLint

## Executando localmente

```bash
npm install
npm run dev
```

### Validação e build

```bash
npx tsc --noEmit
npm test
npm run lint
npm run build
```

## Variáveis de ambiente

Copie `.env.example` para `.env` e defina o ID do formulário de contato (Formspree):

```env
VITE_FORMSPREE_ID=seu_formspree_id
```

## Contato

- **LinkedIn:** https://www.linkedin.com/in/leonardo-b-castro/
- **GitHub:** https://github.com/leocastrob
- **Email:** leonardobarbosadecastro@gmail.com
