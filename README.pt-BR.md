# Odonto Aurora — landing page de clínica odontológica

[English](README.md) | **Português**

> **Projeto fictício para portfólio.** A clínica, os profissionais, os CROs, os convênios e os depoimentos são inventados.

Landing page moderna, rápida e acessível para uma clínica odontológica fictícia em Campinas – SP. Feita para parecer
um site real de agência: tipografia caprichada, paleta "saúde premium", animações sutis com Motion e agendamento que
termina direto no WhatsApp — **sem backend, sem banco e sem variáveis de ambiente**.

**Demo:** [odonto-aurora.vercel.app](https://odonto-aurora.vercel.app)

> 🔀 **Mesmo template, outro negócio:** a branch `restaurante` traz este site trocado para um restaurante fictício
> (Alecrim & Brasa) — só os arquivos de conteúdo, paleta, ilustração e logo mudam, os componentes são os mesmos.
> Demo do restaurante: [alecrim-e-brasa.vercel.app](https://alecrim-e-brasa.vercel.app)

| Desktop (1440px)                                                                        | Mobile (375px)                                                                         |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/desktop.png" alt="Página completa no desktop" width="520" /> | <img src="docs/screenshots/mobile.png" alt="Página completa no celular" width="220" /> |

> 🎨 Veja a [revisão de design com antes/depois](docs/design-review.md) (10 pontos de visual/UX corrigidos, em inglês).

## Stack

- **Next.js 16** (App Router, Server Components por padrão, Cache Components) + **TypeScript** estrito
- **Tailwind CSS 4** + **shadcn/ui** (Radix) com tokens de tema próprios
- **Motion** (`motion/react`, com `LazyMotion`) para animações
- **lucide-react** para ícones · **next/font** com Plus Jakarta Sans (títulos) e Inter (texto)
- **react-hook-form** + **zod** no formulário · **sonner** para notificações
- **Playwright** + **axe** (testes E2E e de acessibilidade, screenshots), **Lighthouse CI** e **GitHub Actions**

## Funcionalidades

- **Conteúdo 100% centralizado** em [`src/config/content/`](src/config/content) (tipado) — troque os arquivos e tenha outro negócio
- Header fixo com blur ao rolar, menu mobile (Sheet) acessível e destaque da seção ativa
- **Modo escuro** (claro/escuro/sistema, sem "piscar") com paleta própria em tokens — prints em
  [`docs/screenshots/desktop-dark.png`](docs/screenshots/desktop-dark.png) e [`mobile-dark.png`](docs/screenshots/mobile-dark.png)
- Hero com composição em SVG/gradientes (sem fotos) e animação de entrada em CSS (não atrasa o LCP)
- Contadores animados ao entrar na tela, cards com hover animado, bento grid, timeline que "preenche" com a rolagem
- Equipe com avatares de iniciais (aceita foto opcional via `next/image`)
- Depoimentos em marquee com pausa (hover, foco e botão) e fallback estático para "reduzir movimento"
- FAQ com Accordion, convênios em chips, "parcelamos em até 12x"
- **Página para cada tratamento** (`/tratamentos/<slug>`) com descrição longa, o que está incluso, FAQ próprio, "outros
  tratamentos", metadata e JSON-LD (`MedicalProcedure` + `BreadcrumbList` + `FAQPage`), geradas a partir dos arquivos de conteúdo
- **Política de privacidade (LGPD)** em `/privacidade`, com link no rodapé e no formulário (inclui dados de saúde).
  Sem aviso de cookies porque o site não usa cookies nem rastreamento (só a preferência de tema fica no `localStorage`)
- **Agendamento**: formulário com máscara de WhatsApp, Select de tratamento, período e validação zod → abre o
  `wa.me` com a mensagem pronta + toast de sucesso
- Localização com mapa ilustrativo em SVG e botão "Como chegar" (Google Maps, sem iframe)
- Botão flutuante do WhatsApp
- **SEO**: metadata completa, Open Graph/Twitter gerados com `next/og`, ícones, `sitemap.xml`, `robots.txt`,
  manifest e JSON-LD `Dentist` (schema.org) gerado dos arquivos de conteúdo
- **Acessibilidade**: HTML semântico, skip link, foco visível, rótulos ARIA, contraste AA e `MotionConfig reducedMotion="user"`

### Lighthouse (build de produção, no CI)

|         | Performance | Acessibilidade | Boas práticas | SEO |
| ------- | ----------- | -------------- | ------------- | --- |
| Mobile  | 98–100      | 100            | 100           | 100 |
| Desktop | 100         | 100            | 100           | 100 |

Medido no GitHub Actions (3 execuções por PR); os relatórios ficam no artefato `reports` de cada execução. Medido em outra
máquina, o número de performance mobile muda (depende da CPU).

## Como rodar

Requer **Node 22** (ou mais novo) e npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

Outros comandos:

```bash
npm run format       # Prettier (também ordena imports e classes do Tailwind)
npm run lint         # ESLint
npm run build        # build de produção
npm run start        # serve o build de produção
npm run screenshots  # (com o start rodando) gera docs/screenshots/{,en/}{mobile,desktop}{,-dark}.png
npm run test:e2e     # (depois do build) testes E2E: formulário, menu, âncoras, overflow, acessibilidade, SEO
npm run lhci         # (depois do build) Lighthouse CI mobile e desktop com notas mínimas
```

Não é preciso ter Chrome instalado: `screenshots`, `test:e2e` e `lhci` baixam antes o Chromium do Playwright
(`npm run browsers`, só na primeira vez) e usam ele, qualquer que seja o seu navegador. O Lighthouse aceita `CHROME_PATH`
para usar outro Chrome. No Linux, se faltar biblioteca do sistema, rode `npx playwright install-deps chromium` (pede sudo).

## Idiomas (português e inglês)

- Português na raiz (`/`, `/tratamentos/…`, `/privacidade`) e inglês em `/en` (`/en/treatments/…`, `/en/privacy`), com seletor
  no header que mantém a página equivalente, `hreflang`, sitemap com os dois idiomas e imagem Open Graph por idioma.
- Os textos ficam em `src/config/content/pt/` e `content/en/` (o inglês herda o português e sobrescreve só o texto,
  então cores, logo e contatos são compartilhados). Para adicionar um idioma, crie uma pasta em `content/`, registre em
  `sites` (`src/config/site.ts`) e adicione o código em `src/config/locales.ts`.
- Cada página envia ao navegador só o texto do idioma dela — o conteúdo não entra no bundle de JavaScript.

## Como trocar o conteúdo (`content/`)

Todo texto, número, serviço, depoimento, contato e link está em **`src/config/content/`** (`pt/`, `en/`: um arquivo por seção), tipado por
`src/config/types/`. Os componentes **não têm texto do negócio no JSX** — só leem esse objeto.

Para transformar o site em um restaurante, pet shop, estúdio etc.:

1. Edite `brand`, `seo`, `contact`, `address`, `openingHours` e `social`.
2. Troque `brand.schemaType` pelo tipo schema.org do negócio (`Restaurant`, `PetStore`, `BeautySalon`…).
3. Reescreva as seções (`hero`, `stats`, `treatments`, `differentials`, `steps`, `team`, `testimonials`,
   `payment`, `faq`, `booking`, `location`, `footer`). O nome dos campos é genérico o bastante para serviços em geral
   (ex.: `treatments` vira o cardápio/serviços).
4. Ícones são referenciados por nome (`icon: "sparkles"`). A lista fica em [`src/lib/icons.ts`](src/lib/icons.ts) —
   para usar outro ícone do lucide, importe e adicione ao mapa.
5. A mensagem enviada ao WhatsApp é montada por `booking.form.whatsappMessage`, e as opções do formulário vêm de
   `booking.form.treatment.options` e `booking.form.period.options`.
6. Atualize `author` com seu nome e link (aparece no rodapé: "Projeto fictício desenvolvido para portfólio por …").
7. Cores: ajuste os tokens em `src/app/globals.css` (`--primary`, `--accent`, `--warm`, `--primary-deep`, `--footer`,
   `--illus-*`…) e as cores em hex de `site.theme` (imagem Open Graph, favicon e manifest).
8. Visual do hero e logo: `hero.visual.illustration` escolhe uma ilustração de
   [`src/components/illustrations`](src/components/illustrations/index.tsx) e `brand.logo.glyph` é o desenho do logo
   (path SVG em 40×40).
9. Fotos reais (opcionais): veja [`public/images/README.md`](public/images/README.md).

## Deploy na Vercel

1. Suba o repositório no GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório — o framework Next.js é detectado sozinho.
3. Clique em **Deploy**. Não há variáveis de ambiente, banco ou serviço externo para configurar.
4. A URL pública (usada em SEO, sitemap e Open Graph) é detectada sozinha pelo domínio de produção da Vercel. Para um
   domínio próprio, defina `NEXT_PUBLIC_SITE_URL` nas variáveis de ambiente do projeto (opcional).

## Estrutura

```text
src/
  app/[lang]/          rotas por idioma: layout, página, privacidade, [collection]/[slug], not-found, imagens OG/Twitter
  app/                 globals.css, sitemap, robots, manifest, ícones, OG compartilhado
  proxy.ts             serve o português sem prefixo e redireciona /pt/*
  config/              site.ts (registro de idiomas), locales.ts (códigos de idioma), content/ (pt/, en/: um arquivo por seção), types/ (tipos por domínio e seção), client-site.ts (parte segura para o cliente)
  components/
    sections/          uma seção por arquivo (hero, treatments, booking…)
    layout/            header, footer, botão do WhatsApp
    motion/            Reveal/Stagger/HoverCard (animações reutilizáveis)
    icons/             ícones de marca
    illustrations/     ilustrações SVG do hero
    ui/                componentes do shadcn/ui
  lib/                 format, i18n, icons, items, json-ld, links, paths, phone, seo, site-url, utils, year
  assets/fonts/        fontes Plus Jakarta Sans (imagens OG)
public/images/         fotos reais opcionais
scripts/               screenshots e Lighthouse CI (Chromium do Playwright)
tests/e2e/             testes Playwright (rodam no CI a cada PR)
.github/workflows/     CI: lint, build, E2E e Lighthouse
.claude/rules/         regras do projeto para o Claude Code
docs/                  revisão de design e prints (português na raiz, inglês em en/)
```

---

Projeto fictício desenvolvido para portfólio por [Vitor Valentim Silva](https://github.com/vitorvalentimsilva).
