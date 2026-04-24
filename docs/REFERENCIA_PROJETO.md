# Referência do Projeto - site-app-blackbird

## 1. Objetivo do projeto
Landing page institucional do app **EscudoPro** (segurança/privacidade para Android), com foco em aquisição de usuários via CTA para Google Play e páginas legais.

## 2. Stack e execução
- Framework: Next.js 15 (App Router)
- Linguagem: TypeScript + React 18
- Estilo: Tailwind CSS v4 + utilitários customizados em CSS
- UI base: shadcn/ui (parcial)
- Ícones: lucide-react

Comandos principais:
- `pnpm dev`
- `pnpm build`
- `pnpm start`
- `pnpm lint`

## 3. Estrutura de pastas
- `app/`
- `components/`
- `components/ui/`
- `lib/`
- `public/`
- `docs/` (documentação)

Arquivos chave:
- `app/layout.tsx`: metadados SEO, fonte Poppins, estrutura raiz
- `app/page.tsx`: composição da home (seções)
- `app/globals.css`: tokens e utilitários globais em uso
- `components/*.tsx`: seções da landing

## 4. Rotas existentes
- `/` (home)
- `/politica-de-privacidade`
- `/excluir-conta`

Todas as rotas atuais são estáticas (SSG no build).

## 5. Fluxo da home
Ordem de renderização em `app/page.tsx`:
1. `Header`
2. `HeroSection` (`#inicio`)
3. `AppShowcaseSection`
4. `TransparencySection`
5. `AIFeaturesSection` (`#ia`)
6. `FeaturesSection` (`#funcionalidades`)
7. `ComingSoonSection`
8. `PricingSection` (`#planos`)
9. `TeamSection` (`#equipe`)
10. `ContactSection` (`#contato`)
11. `Footer`

Menu do header faz scroll suave para âncoras internas.

## 6. Identidade visual atual (baseline)

### 6.1 Tipografia
- Fonte principal: **Poppins** (400, 500, 600, 700)
- Definida via `next/font/google` em `app/layout.tsx`
- Aplicada como `font-sans` no `body`

### 6.2 Paleta predominante
- Base: preto/cinza escuro (`#000`, `#0a0a0a`, `#1a1a1a`)
- Dourado da marca: `#d4a24a` (com variações como `#e5b75f` e `#b8883a`)
- Verde de destaque secundário: `#4ade80`
- Azul de destaque secundário: `#3b82f6`

### 6.3 Linguagem visual
- Alto contraste (dark-first)
- Muito uso de gradiente, glow, blur e sombras grandes
- Cartões com borda sutil e hover com brilho
- CTA principal sempre em dourado

### 6.4 Utilitários globais customizados
No `app/globals.css`:
- `glow-gold`, `glow-gold-strong`, `text-glow-gold`
- `gradient-gold`, `gradient-dark`
- `animate-float`, `animate-pulse-slow`, `animate-pulse-glow`
- `backdrop-blur-glass`
- utilitários de recorte diagonal

## 7. Conteúdo e branding no código
- Nome exibido: `escudopro` (minúsculo em vários pontos)
- SEO/OpenGraph aponta para `escudopro.com`
- JSON-LD define produto como `SoftwareApplication`
- Dados corporativos e legais aparecem no footer e nas páginas legais

## 8. Assets e mídia
- Logos e mockups em `public/`
- Fotos de equipe em `public/`
- Prints do app em `.avif` e `.jpg`
- `next/image` é usado de forma consistente

## 9. Estado técnico atual
- Build de produção: **ok**
- Typecheck no build: **ativado**
- Lint no build: **ativado**
- `images.unoptimized: true` ativo no Next config
- Auditoria de dependências (`pnpm audit --prod`): **sem vulnerabilidades conhecidas**

Alertas observados no build:
- Nenhum alerta crítico de build após ajustes básicos

## 10. Pontos de atenção antes do redesign
- Cores e textos de marca estão hardcoded em vários componentes (sem camada central de design tokens de marca)
- Conteúdo legal/política está duplicado em mais de um local

## 11. Arquivos prioritários para mudança de identidade visual
- `app/globals.css` (tokens, utilitários e base de tema)
- `components/header.tsx`
- `components/hero-section.tsx`
- `components/app-showcase-section.tsx`
- `components/transparency-section.tsx`
- `components/ai-features-section.tsx`
- `components/features-section.tsx`
- `components/coming-soon-section.tsx`
- `components/pricing-section.tsx`
- `components/team-section.tsx`
- `components/contact-section.tsx`
- `components/footer.tsx`
- `app/layout.tsx` (metadados e branding SEO)

## 12. Recomendação de estratégia para próxima etapa
1. Definir novo sistema de marca (cores, tipografia, tom visual, componentes-chave)
2. Centralizar tokens globais no `app/globals.css`
3. Aplicar redesign por blocos (header+hero, conteúdo intermediário, fechamento/footer)
4. Revisar SEO/meta e textos finais de marca
5. Rodar build e validação visual desktop/mobile

---

Documento criado após leitura do código atual para servir como base de mudanças na identidade visual.
