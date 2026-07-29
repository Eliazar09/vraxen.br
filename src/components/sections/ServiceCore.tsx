'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { cn } from '@/lib/utils';

const CoreCanvas = dynamic(() => import('./CoreCanvas'), { ssr: false, loading: () => null });

const EASE = [0.16, 1, 0.3, 1] as const;

const STAGES = [
  {
    num: '01',
    name: 'Sites',
    line: 'Sua presença, alcançando o mundo inteiro.',
    href: '/servicos/sites',
    shape: 'esfera',
  },
  {
    num: '02',
    name: 'Sistemas',
    line: 'O motor que faz sua operação girar.',
    href: '/servicos/sistemas',
    shape: 'camadas',
  },
  {
    num: '03',
    name: 'Automação',
    line: 'O trabalho que se repete, sem você.',
    href: '/servicos/automacao',
    shape: 'fluxo',
  },
];

export function ServiceCore() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const next = Math.max(0, Math.min(STAGES.length - 1, Math.floor(p * STAGES.length)));
    setIndex((cur) => (cur === next ? cur : next));
  });

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Pausa o render WebGL quando a secao sai da tela
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const jump = (i: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * (i / STAGES.length) + 8;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const stage = STAGES[index];

  return (
    <section
      ref={wrapRef}
      aria-label="O núcleo, três serviços"
      className="relative border-b border-white/[0.06]"
      style={{ height: `${STAGES.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Brilho vinho de fundo */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vmin] h-[85vmin] rounded-full blur-[110px] opacity-70 pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgb(var(--wine) / 0.5), transparent 68%)' }}
        />

        {/* Campo 3D */}
        <div className="absolute inset-0">
          {!reduced && <CoreCanvas formation={index} active={active} reduced={reduced} />}
        </div>

        {/* Vinheta para legibilidade do texto */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgb(var(--ink)/0.92) 0%, rgb(var(--ink)/0.45) 38%, transparent 62%)',
          }}
        />

        {/* Conteudo */}
        <div className="relative h-full container flex items-end md:items-center pb-20 md:pb-0">
          <div className="w-full flex items-end justify-between gap-8">
            {/* Texto */}
            <div className="max-w-[20ch]">
              <p className="section-label mb-6">O NÚCLEO</p>

              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage.num}
                    initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -26, filter: 'blur(6px)' }}
                    transition={{ duration: 0.55, ease: EASE }}
                  >
                    <span
                      className="block font-mono text-xs tracking-[0.4em] mb-3"
                      style={{ color: 'rgb(var(--red))' }}
                    >
                      {stage.num} / {stage.shape}
                    </span>

                    <h2
                      className="font-display font-light text-paper leading-[0.95] lowercase"
                      style={{ fontSize: 'var(--fs-h1)' }}
                    >
                      {stage.name}
                    </h2>

                    <p
                      className="font-sans text-paper-dim mt-5 leading-snug max-w-[22ch]"
                      style={{ fontSize: 'var(--fs-lead)' }}
                    >
                      {stage.line}
                    </p>

                    <Link
                      href={stage.href}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-paper mt-8 border-b border-red/50 pb-1 hover:border-red hover:gap-3 transition-all duration-300"
                    >
                      Ver o serviço
                      <span aria-hidden="true" style={{ color: 'rgb(var(--red))' }}>
                        →
                      </span>
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Trilho lateral */}
            <nav className="hidden md:flex flex-col gap-5 shrink-0" aria-label="Navegar entre os serviços">
              {STAGES.map((s, i) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => jump(i)}
                  aria-label={`Ir para ${s.name}`}
                  aria-current={i === index ? 'true' : undefined}
                  className="group flex items-center gap-4 justify-end"
                >
                  <span
                    className={cn(
                      'font-mono text-[11px] tracking-widest transition-colors duration-300',
                      i === index ? 'text-paper' : 'text-paper-soft/45 group-hover:text-paper-dim'
                    )}
                  >
                    {s.name}
                  </span>
                  <span className="relative block w-10 h-px bg-white/15 overflow-hidden">
                    <motion.span
                      className="absolute inset-0 origin-left"
                      style={{ background: 'rgb(var(--red))' }}
                      initial={false}
                      animate={{ scaleX: i === index ? 1 : 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Progresso inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.07]">
          <motion.div
            className="h-full origin-left"
            style={{ background: 'rgb(var(--red))', scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </section>
  );
}
