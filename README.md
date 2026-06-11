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
