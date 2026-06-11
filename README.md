# 2000s Rap Legacy

Editorial single-page sobre o legado do rap dos anos 2000 — 2Pac, The Notorious B.I.G. e Eminem.
Estética dark/editorial: preto profundo, off-white quente, acento bronze, tipografia Bodoni Moda + Archivo + Space Mono.

## Stack

- Vite + React 19 + TypeScript (strict)
- CSS Modules (sem dependências de UI)
- Dados mockados e tipados em `src/data`

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + build de produção
npm run preview  # serve o build
```

> Requer Node.js 20.19+ ou 22.12+.

## Deploy — GitHub Pages

O repositório já vem com CI de deploy em [.github/workflows/deploy.yml](.github/workflows/deploy.yml):
todo push na branch `main` builda o site e publica no GitHub Pages via Actions.

1. Crie um repositório no GitHub e faça push da `main`.
2. No repositório: **Settings → Pages → Source: GitHub Actions** (o workflow também tenta
   habilitar isso sozinho via `enablement: true` na primeira execução).
3. O site sai em `https://<usuario>.github.io/<repo>/`.

O `base` do Vite é derivado automaticamente de `GITHUB_REPOSITORY` no CI
([vite.config.ts](vite.config.ts)) — renomear o repositório não quebra o deploy,
e o build local continua servido de `/`.

## Estrutura

```
src/
  components/   Navbar, SectionHeader, ArtistCard, AlbumCard, TimelineItem, QuoteBlock
  sections/     Hero, Legends, EraTimeline, Albums, Quotes, Footer
  data/         types.ts + artists, albums, timeline, quotes (mock data)
  hooks/        useReveal (scroll reveal via IntersectionObserver)
  styles/       global.css (design tokens, grain, reveal primitives)
```

## Notas de design

- Sem fotografias: os "retratos" e capas são composições tipográficas duotone em CSS
  (monogramas em Bodoni com text-stroke sobre gradientes), evitando material com direitos autorais.
- Grain de filme via SVG `feTurbulence` em data-URI, fixo sobre a página inteira.
- Reveal on scroll com `IntersectionObserver` + transições CSS; respeita `prefers-reduced-motion`.
- Grid assimétrico: card central deslocado na seção Legends, álbum em destaque com `span 2` na grade.
