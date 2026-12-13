import SoftAurora from '@/components/SoftAurora';
import { Navbar } from '@/components/Navbar';
import { HeroStage } from '@/components/HeroStage';
import { FeaturesGrid } from '@/components/FeaturesGrid';
import { DownloadSection } from '@/components/DownloadSection';
import { FaqSection } from '@/components/FaqSection';
import { Screenshots } from '@/components/Screenshots';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-midnight">
      <div className="fixed inset-0 pointer-events-none z-0">
        <SoftAurora
          color1="#22D3EE"
          color2="#e100ff"
          speed={0.55}
          scale={1.45}
          opacity={0.68}
          tilt={-8}
        />
      </div>
      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
          <HeroStage />
          <FeaturesGrid />
          <Screenshots />
          <DownloadSection />
          <FaqSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
