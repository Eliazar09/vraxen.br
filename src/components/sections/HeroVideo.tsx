'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { waLink } from '@/config/site';

/* ────────────────────────────────────────────────────────────
   HeroVideo, hero minimal claro com vídeo full-screen.
   Versão nova (experimental). Para voltar ao hero anterior,
   troque <HeroVideo /> por <Hero /> em src/app/(marketing)/page.tsx.
   ──────────────────────────────────────────────────────────── */

const EASE = [0.16, 1, 0.3, 1] as const;

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4';

const HERO_WA_TEXT =
  'Olá! Vim pelo site da Vraxen e quero um orçamento para o meu projeto.';

const TAGS = ['Sites', 'Sistemas Web', 'Automação'];

const LANGS = [
  { flag: '🇧🇷', label: 'Português' },
  { flag: '🇪🇸', label: 'Español' },
  { flag: '🇺🇸', label: 'English' },
];

/* Palavra que sobe de dentro de uma máscara (animação de letras/palavras). */
function Word({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom mr-[0.22em]">
      <motion.span
        className="inline-block"
        initial={{ y: '115%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.75, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function HeroVideo() {
  return (
    <section
      className="relative flex flex-col justify-between overflow-hidden bg-white"
      style={{ minHeight: '100svh' }}
      aria-label="Apresentação"
    >
      {/* ── Vídeo de fundo (escondido no celular: fundo branco limpo) ── */}
      <div className="absolute inset-0 z-0 hidden md:flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: EASE }}
          className="w-full h-full"
        >
          <video
            src={VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        </motion.div>
      </div>

      {/* Espaçador (empurra o conteúdo para o rodapé do hero) */}
      <div aria-hidden="true" />

      {/* ── Conteúdo inferior sobre gradiente branco ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: EASE }}
        className="relative z-30 w-full"
        style={{
          background:
            'linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0.8) 50%, transparent 100%)',
        }}
      >
        <div className="container flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8 pb-24 md:pb-14 pt-20 md:pt-24">
          {/* Bloco esquerdo */}
          <div>
            {/* Subtítulo */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
              className="flex items-center gap-2.5 mb-5"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#EF0606] opacity-60" style={{ animation: 'scroll-pulse 1.6s ease-in-out infinite' }} />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EF0606]" />
              </span>
              <span className="font-sans text-[13px] text-black/55">
                Empresa brasileira, atendemos o mundo todo
              </span>
            </motion.div>

            {/* Título com palavras animadas */}
            <h1
              className="font-sans font-light text-black"
              style={{
                fontSize: 'clamp(2.1rem, 8.5vw, 4.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.02,
              }}
            >
              <span className="block">
                <Word delay={0.75}>Um</Word>
                <Word delay={0.83}>estúdio,</Word>
                <Word delay={0.91}>zero</Word>
              </span>
              <span className="block">
                <Word delay={0.99}>
                  limites<span style={{ color: '#EF0606' }}>.</span>
                </Word>
                <Word delay={1.09}>Sob</Word>
                <Word delay={1.17}>medida.</Word>
              </span>
            </h1>

            {/* Botões */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 mt-7 md:mt-8"
            >
              <a
                href={waLink(HERO_WA_TEXT)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Quero meu orçamento pelo WhatsApp"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EF0606] text-white font-sans text-sm font-medium px-6 py-3.5 sm:py-3 hover:bg-[#c50505] transition-colors duration-300 active:scale-[0.98]"
              >
                Quero meu orçamento
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <Link
                href="/projetos"
                aria-label="Ver projetos da Vraxen"
                className="inline-flex items-center justify-center rounded-full border border-black/35 text-black font-sans text-sm px-6 py-3.5 sm:py-3 hover:border-black/60 hover:bg-black/[0.03] transition-colors duration-300"
              >
                Ver projetos
              </Link>
            </motion.div>

            {/* Idiomas, chips no desktop */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.15, ease: EASE }}
              className="hidden md:flex flex-wrap items-center gap-2.5 mt-7"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-black/40 mr-1">
                Falamos
              </span>
              {LANGS.map((lang, i) => (
                <motion.span
                  key={lang.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.3 + i * 0.12, ease: EASE }}
                  whileHover={{ y: -3 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/70 backdrop-blur border border-black/[0.10] text-black/70 font-sans text-[12px] px-3 py-1.5 shadow-[0_2px_10px_rgb(0_0_0_/_0.06)]"
                >
                  <span className="text-[13px] leading-none">{lang.flag}</span>
                  {lang.label}
                </motion.span>
              ))}
            </motion.div>

            {/* Idiomas, texto simples no celular */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.15, ease: EASE }}
              className="md:hidden mt-6 font-sans text-[13px] text-black/55"
            >
              Atendemos em português, espanhol e inglês.
            </motion.p>
          </div>

          {/* Bloco direito, tags (escondido no celular para não poluir) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
            className="hidden md:flex flex-wrap items-center gap-2 shrink-0"
          >
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white border border-black/[0.12] text-black/70 font-sans text-[11px] px-4 py-2"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
