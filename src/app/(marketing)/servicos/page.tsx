import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/content/services';
import { Reveal } from '@/components/primitives/RevealText';
import { MagneticLink } from '@/components/primitives/MagneticLink';
import { alternates } from '@/config/i18n';
import ServicosMenuClient from './ServicosMenuClient';
import { ServicosDetail } from './ServicosDetail';

export const metadata: Metadata = {
  title: 'Serviços | Sites, Sistemas Web e Automação',
  description:
    'Criação de sites, desenvolvimento de sistemas web sob medida, automação de WhatsApp, segurança e manutenção. Orçamento personalizado, sem compromisso.',
  alternates: alternates('/servicos'),
};

export default function ServicosPage() {
  const serviceImages: Record<string, string> = {
    sites: '/services/sites.png',
    sistemas: '/services/sistemas.png',
    automacao: '/services/automacao.png',
  };

  const menuItems = services.map((s) => ({
    link: `/servicos/${s.slug}`,
    text: s.title,
    image: serviceImages[s.slug] || `/services/sites.png`,
  }));

  return (
    <>
      {/* FlowingMenu, full viewport */}
      <div className="relative w-full" style={{ height: '100dvh', paddingTop: '80px' }}>
        <ServicosMenuClient items={menuItems} />
      </div>

      {/* Detalhe de cada serviço, com parallax e scroll reveals */}
      <ServicosDetail services={services} />

      {/* CTA */}
      <section className="section">
        <div className="container text-center">
          <Reveal>
            <h2 className="font-display font-light text-paper mb-8" style={{ fontSize: 'var(--fs-h2)' }}>
              Não sabe por onde começar?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-sans text-paper-dim mb-10 max-w-[48ch] mx-auto">
              Fale com a gente. Em poucos minutos entendemos seu negócio e indicamos o melhor ponto de partida, sem compromisso.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <MagneticLink>
              <Link
                href="/contato"
                className="inline-flex items-center gap-3 font-mono text-sm uppercase tracking-widest bg-red text-paper px-8 py-4 hover:bg-red-deep transition-colors duration-300"
              >
                Falar com a Vraxen →
              </Link>
            </MagneticLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
