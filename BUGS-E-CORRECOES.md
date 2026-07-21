# BUGS E CORREÇÕES — Vraxen (PT-BR)

Varredura completa da versão **PT-BR** (fonte da verdade). Stack: Next.js 14 + TypeScript + Tailwind.
Validação final: `next lint` → **0 warnings/errors** · `tsc --noEmit` → **exit 0** · `next build` → **exit 0** (24 páginas).

| # | Arquivo | Linha | Versão | Categoria | Descrição do bug | Gravidade | Correção aplicada | Status |
|---|---------|-------|--------|-----------|------------------|-----------|-------------------|--------|
| 1 | src/config/site.ts | 2–20 | PT | Marca | Nome/dominio/e-mail/redes antigos (Arvex) | Crítico | Reescrito para Vraxen, vraxen.online, vraxen.support@gmail.com, @vraxen | Corrigido |
| 2 | (28 arquivos) | — | PT | Marca | Ocorrências de "arvex/Arvex/ARVEX" no código | Crítico | Substituição global → Vraxen; verificação final = 0 ocorrências | Corrigido |
| 3 | src/components/layout/Nav.tsx | 80–95, 158–163 | PT | Marca/UX | Logo `/logo.png` com marca antiga + texto "Arvex" | Alto | Logo removido (sem logo por ora), wordmark `vraxen.` (minúsculo, ponto vermelho) | Corrigido |
| 4 | src/styles/tokens.css | 6–13 | PT | Design | Vermelho `#E63946` e off-white `#F5F3EE` fora do brief | Médio | Alinhado a `#EF0606` / `#EFEEE8` | Corrigido |
| 5 | (12 arquivos) | várias | PT | Design | Cores antigas hardcoded (`#e63946`, `#f5f3ee`, `rgb(230 57 70)`, `rgb(245 243 238)`) | Médio | Migradas para o novo brand (0 resíduos) | Corrigido |
| 6 | src/app/og/route.tsx | 46 | PT | Marca | Código antigo "ARV–01" no OG image | Baixo | Trocado para "VRX–01" | Corrigido |
| 7 | src/app/(marketing)/sobre/page.tsx · contato/page.tsx | 8, 74, 9 | PT | Conteúdo | Resíduo "Vraxen BR" (nome é só "Vraxen") | Baixo | Corrigido para "Vraxen" | Corrigido |
| 8 | src/app/layout.tsx | 101–103 | PT | Regra de negócio | JSON-LD com `priceRange`/`currenciesAccepted`/`paymentAccepted` (preço) | Alto | Removidos (regra: sem preço) | Corrigido |
| 9 | src/components/sections/PricingSection.tsx | 9–277 | PT | Regra de negócio | Seção de preços (R$680/1200/1680 + manutenção + "50% entrada") | Crítico | Reescrita como "Orçamento sob medida" + CTA WhatsApp, sem valores | Corrigido |
| 10 | src/components/sections/ContactForm.tsx | 41–46, 575 | PT | Regra de negócio | Campo `price` (R$) nas opções de serviço | Alto | Campo e render removidos | Corrigido |
| 11 | src/components/ui/display-cards.tsx | 21, 58, 71, 84 | PT | Regra de negócio | Preços em `date`/default (R$680/1200/1680/1500) | Alto | Trocados por "Orçamento sob medida" | Corrigido |
| 12 | src/content/services.ts | 54, 66, 127, 138, 196, 207 | PT | Regra de negócio | Campo `from` com valores (R$) | Médio | Trocado para "Sob medida" (campo nem era renderizado) | Corrigido |
| 13 | src/content/faq.ts | 18 | PT | Regra de negócio | Resposta citava "R$10k" e "50% de entrada" | Alto | Reescrita sem valores | Corrigido |
| 14 | src/components/sections/Hero.tsx | 191–209 | PT | UX/Conversão | CTA primário ia para /contato, não WhatsApp | Médio | Primário → WhatsApp (texto pré-preenchido + aria-label); secundário → formulário | Corrigido |
| 15 | src/components/sections/CTAFinal.tsx | 44–77 | PT | UX/Conversão | CTA final ia para /contato | Médio | Primário → WhatsApp; secundário → formulário | Corrigido |
| 16 | src/components/sections/ServicePageTemplate.tsx | 139–148, 195–202 | PT | UX/Conversão | CTAs de serviço iam só para /contato | Médio | Pacotes + CTA final → WhatsApp; secundário → formulário | Corrigido |
| 17 | src/components/ui/card-stack.tsx | 318 | PT | Segurança | `target="_blank"` sem `rel="noopener noreferrer"` | Alto | Componente era dead code → **removido** (resolve o risco) | Corrigido |
| 18 | src/components/ui/card-stack.tsx | 338 | PT | Performance | `<img>` sem otimização (no-img-element) | Baixo | Componente dead code → removido | Corrigido |
| 19 | src/components/ui/logo-cloud-2.tsx | 69 | PT | Performance | `<img>` sem otimização (no-img-element) | Baixo | Componente dead code → removido | Corrigido |
| 20 | src/components/ui/bucket.tsx | — | PT | Dead code | Componente não importado em lugar nenhum | Baixo | Removido | Corrigido |
| 21 | src/components/ui/visual-1.tsx | — | PT | Dead code | Componente não importado | Baixo | Removido | Corrigido |
| 22 | src/components/ui/animated-card.tsx | — | PT | Dead code | Componente não importado | Baixo | Removido | Corrigido |
| 23 | src/components/ui/infinite-ribbon.tsx | — | PT | Dead code | Componente não importado | Baixo | Removido | Corrigido |
| 24 | package.json | 14 | PT | Performance | Dependência `@number-flow/react` instalada e não usada | Médio | Removida + lockfile sincronizado (`npm install`) | Corrigido |
| 25 | src/components/ui/wave-path.tsx | 15–17 | PT | Code quality | `useEffect` com warning `react-hooks/exhaustive-deps` | Baixo | Comentado + `eslint-disable` justificado (efeito de montagem) | Corrigido |
| 26 | src/components/ui/3d-gallery-photography.tsx | 378 | PT | Performance | `<img>` de fallback sem lazy | Baixo | Add `loading="lazy"` + `decoding="async"` | Corrigido |
| 27 | src/app/layout.tsx | 28–72 | PT | SEO | Sem hreflang; title/description genéricos | Médio | hreflang (pt/es/en + x-default), title/description/keywords reescritos | Corrigido |
| 28 | src/app/(marketing)/projetos/page.tsx | — | PT | SEO | Página client sem metadata (sem title/canonical) | Médio | Criado `projetos/layout.tsx` com metadata + hreflang | Corrigido |
| 29 | (5 páginas internas) | — | PT | SEO | Faltava `alternates`/canonical/hreflang | Médio | Adicionado `alternates()` em serviços, sobre, contato, política, subpáginas | Corrigido |
| 30 | src/app/sitemap.ts | — | PT | SEO | Sitemap sem hreflang | Baixo | Add `alternates.languages` por rota | Corrigido |
| 31 | src/components/layout/WhatsAppButton.tsx | 33 | PT | UX | Botão flutuante colidiria com o chatbot (mesma posição) | Médio | Movido `bottom-6` → `bottom-24` (empilha acima do chat) | Corrigido |

## Itens que exigem AÇÃO MANUAL (não corrigíveis automaticamente)

| # | Item | Motivo | Solução recomendada |
|---|------|--------|---------------------|
| M1 | Persistência de leads (API /contato) | `src/app/api/contact/route.ts` só faz `console.log` (TODO deixado no código) | Escolher provider (Google Sheets / Notion / Airtable / Resend) e implementar no `route.ts`. Chatbot já conduz ao WhatsApp como canal principal. |
| M2 | Re-vincular deploy | `.vercel/project.json` teve `projectName` alterado para "vraxen". Além disso o DNS aponta para Hostinger (2.57.91.91), não Vercel | Confirmar onde o site é hospedado e re-linkar/re-deploy no painel correto. |
| M3 | Logo/ícones da marca | `public/logo.png`, `src/app/icon.png` podem conter a marca antiga renderizada. Usuário optou por "sem logo por ora" — wordmark é texto | Regenerar `logo.png`/`icon.png`/favicon quando houver identidade visual definitiva. |
| M4 | Chave de API do chatbot (IA) | `sendToAI()` está isolada e comentada, com fallback para o fluxo de botões | Implementar endpoint `/api/chat` e configurar a chave da IA quando desejar ativar. |
| M5 | Domínio e DNS | `vraxen.online` já configurado no DNS | Garantir HTTPS e apontar para o deploy final. |

## Auditoria de pé a cabeça, 2ª rodada (2026-07-20)

Revarredura completa após as rodadas de redesign (hero de vídeo, seções novas, animações de scroll).

| # | Arquivo | Categoria | Descrição | Correção | Status |
|---|---------|-----------|-----------|----------|--------|
| 32 | src/components/sections/Manifesto.tsx | Dead code | Import `LayeredText` (dynamic) importado e nunca usado | Removido na reescrita cinética | Corrigido |
| 33 | src/components/ui/wave-text.tsx | Dead code | Componente sem uso após reescrita do Manifesto | Arquivo removido | Corrigido |
| 34 | src/components/ui/layered-text.tsx | Dead code | Componente sem uso | Arquivo removido | Corrigido |
| 35 | src/app/(marketing)/servicos/page.tsx | Regra de negócio | Botão "Ver planos e preços" citava preço | Trocado para "Ver detalhes" | Corrigido |
| 36 | src/components/layout/Nav.tsx | UX/Legibilidade | Links da nav com baixo contraste sobre seções brancas (hero/Sistemas) | Negrito + contraste alto + fundo da barra mais sólido | Corrigido |
| 37 | src/components/chatbot/Chatbot.tsx | UX mobile | Balão de texto proativo atrapalhava no celular | Escondido no mobile (só desktop) | Corrigido |
| 38 | src/components/sections/HeroVideo.tsx | Responsividade | Hero apertada no mobile, tags colidindo com o chat | Botões full-width, tags escondidas no mobile, mais respiro | Corrigido |
| 39 | Dev/local | Infra | HTTP 431 (cabeçalhos grandes) por cookies acumulados no localhost | Dev com `--max-http-header-size` + orientação de limpar cookies | Contornado |

### Verificações que passaram (2ª rodada)
- `next build` → **exit 0**, 25 páginas geradas · `tsc --noEmit` → **0** · `next lint` → **0 warnings**
- 0 travessões "—" (site, bot, downloads) · 0 preços de serviço (os `R$` restantes são dados fake do dashboard de demonstração) · 0 `<img>` sem alt · 0 `href="#"`/vazio · 0 `target="_blank"` sem `rel` · 0 erros no log do dev server
- As 6 ocorrências de "Arvex" são **intencionais** (anúncio do rebrand na página Sobre e no componente RebrandNote)

## Resumo geral

- **1ª rodada:** 31 corrigidos + 5 pendências manuais (M1–M5)
- **2ª rodada:** +8 itens corrigidos (nº 32–39)
- **Total corrigido:** 39 · **Pendências manuais:** 5 (M1–M5, ver acima)
- **Estado:** build limpo, lint limpo, typecheck limpo, sem erros de runtime no dev.
