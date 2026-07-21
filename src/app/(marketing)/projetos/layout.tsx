import type { Metadata } from 'next';
import { alternates } from '@/config/i18n';

export const metadata: Metadata = {
  title: 'Projetos',
  description:
    'Cases e projetos da Vraxen: sites, sistemas web sob medida, ERPs e automações. Veja o que já construímos para clientes no Brasil e no exterior.',
  alternates: alternates('/projetos'),
};

export default function ProjetosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
