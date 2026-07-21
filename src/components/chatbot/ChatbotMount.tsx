'use client';

import dynamic from 'next/dynamic';

/* Carrega o chatbot só no cliente e fora do bundle inicial (code-split).
   Mantém o JS crítico menor, o widget é injetado após a hidratação. */
const Chatbot = dynamic(
  () => import('./Chatbot').then((m) => m.Chatbot),
  { ssr: false, loading: () => null }
);

export function ChatbotMount() {
  return <Chatbot />;
}
