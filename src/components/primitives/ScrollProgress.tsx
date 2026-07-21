'use client';

import { motion, useScroll, useSpring } from 'motion/react';

/* Barra fina no topo que enche conforme a página rola. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[70] origin-left pointer-events-none"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, rgb(var(--wine-soft)), rgb(var(--red)))',
        boxShadow: '0 0 12px rgb(var(--red) / 0.6)',
      }}
    />
  );
}
