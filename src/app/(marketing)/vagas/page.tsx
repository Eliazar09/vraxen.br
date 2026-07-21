import type { Metadata } from 'next';
import { CareersContent } from '@/components/sections/CareersContent';
import { alternates } from '@/config/i18n';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
  title: 'Vagas | Vendedor(a) de Sistemas (comissão 25% a 45%)',
  description:
    'A Vraxen está contratando vendedor(a) de sistemas e sistemas web. Trabalho remoto e comissão de 25% a 45% do lucro por projeto. Candidate-se pelo WhatsApp.',
  alternates: alternates('/vagas'),
};

const jobSchema = {
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: 'Vendedor(a) de Sistemas e Sistemas Web',
  description:
    'Vendedor(a) comissionado(a) para prospectar e vender sites, sistemas web, ERPs e automações. Trabalho 100% remoto. Comissão de 25% a 45% do lucro por projeto vendido.',
  datePosted: '2026-07-20',
  employmentType: 'CONTRACTOR',
  hiringOrganization: {
    '@type': 'Organization',
    name: SITE.name,
    sameAs: SITE.url,
  },
  jobLocationType: 'TELECOMMUTE',
  applicantLocationRequirements: {
    '@type': 'Country',
    name: 'Brasil',
  },
  directApply: true,
};

export default function VagasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchema) }}
      />
      <CareersContent />
    </>
  );
}
