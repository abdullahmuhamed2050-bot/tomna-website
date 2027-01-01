import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ExportMap } from './components/ExportMap';
import { FacilitiesAndCerts } from './components/FacilitiesAndCerts';
import { FaqAndContact } from './components/FaqAndContact';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { RfqModal } from './components/RfqModal';
import { SeasonalCalendar } from './components/SeasonalCalendar';

export function App() {
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqProduct, setRfqProduct] = useState<string>('');

  const handleOpenRfq = (productName?: string) => {
    setRfqProduct(productName || '');
    setRfqOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#101A56]">
      <Header onOpenRfq={handleOpenRfq} />

      <main>
        <Hero onOpenRfq={handleOpenRfq} />
        <AboutSection />
        <ProductCatalog onOpenRfq={handleOpenRfq} />
        <SeasonalCalendar />
        <FacilitiesAndCerts />
        <ExportMap onOpenRfq={handleOpenRfq} />
        <FaqAndContact onOpenRfq={handleOpenRfq} />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <RfqModal
        open={rfqOpen}
        initialProduct={rfqProduct}
        onClose={() => setRfqOpen(false)}
      />
    </div>
  );
}

export default App;
