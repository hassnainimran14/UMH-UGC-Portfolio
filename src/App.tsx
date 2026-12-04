import { ContactSection } from '@/components/ContactSection';
import { FloatingWhatsAppButton } from '@/components/FloatingWhatsAppButton';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { Navbar } from '@/components/Navbar';
import { ProcessSection } from '@/components/ProcessSection';
import { UGCPortfolio } from '@/components/UGCPortfolio';

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <UGCPortfolio />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default App;
