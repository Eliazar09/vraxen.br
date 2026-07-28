import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { NoiseOverlay } from '@/components/layout/NoiseOverlay';
import { Cursor } from '@/components/layout/Cursor';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { ChatbotMount } from '@/components/chatbot/ChatbotMount';
import { ScrollProgress } from '@/components/primitives/ScrollProgress';
import { IntroCinematic } from '@/components/layout/IntroCinematic';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <IntroCinematic />
      <NoiseOverlay />
      <ScrollProgress />
      <Cursor />
      <Nav />
      <WhatsAppButton />
      <ChatbotMount />
      <main id="main-content">
        {children}
      </main>
      <Footer />
    </>
  );
}
