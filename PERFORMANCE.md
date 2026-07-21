# Performance — Vraxen (PT-BR)

Stack: **Next.js 14 (App Router)** em Vercel/Hostinger. Boa parte da otimização já é feita pelo framework.

## Já otimizado pelo Next (nativo)
- **Imagens**: `next/image` com `formats: ['image/avif','image/webp']` + `srcset`/`sizes` automáticos e lazy por padrão.
- **Fontes**: `next/font` (Fraunces, Manrope, JetBrains Mono) — self-hosted, `display: swap`, subset latin, preload.
- **Code splitting**: automático por rota; seções pesadas em `dynamic()`.
- **Headers de segurança/cache**: definidos em `next.config.mjs`.

## Melhorias aplicadas (Tarefa 7)
| Ação | Antes | Depois |
|---|---|---|
| Dependência morta `@number-flow/react` | instalada e não usada | **removida** (package.json + lockfile) |
| Chatbot | no bundle compartilhado de todas as páginas | **code-split** (`dynamic`, `ssr:false`) — fora do caminho crítico |
| WebGL (LineWaves) e galeria 3D | — | confirmado: carregam **on-demand** (dynamic + `IntersectionObserver` + guard `innerWidth < 768` em mobile) |
| `prefers-reduced-motion` | — | respeitado em `globals.css`, `card-stack`, `story-scroll` |

## Métricas de build (produção)
Home `/`: **290 kB** page JS · **475 kB** First Load JS.
Demais rotas: 96–180 kB First Load. Shared por todas: **87.8 kB**.

> O peso do home vem do **design animado rico** (shaders WebGL + galeria 3D + múltiplas seções com motion). Os elementos mais pesados são carregados sob demanda (`ssr:false`), então **não entram no First Load real**; as seções de conteúdo (SEO) permanecem em SSR.

## Recomendações para ir além (90+ mobile), se desejado
1. Auditar `motion/react` — consolidar animações e usar `LazyMotion` para reduzir o bundle do motion.
2. Servir versão estática/leve da galeria 3D e do shader em mobile (imagem em vez de WebGL).
3. Rodar **Lighthouse mobile** no deploy real e medir LCP/CLS/INP (não foi possível rodar headless neste ambiente — pendência de validação no ambiente de deploy).

## Validação
`next build` → **exit 0**, 24 páginas geradas. Typecheck `tsc --noEmit` → **exit 0**.
