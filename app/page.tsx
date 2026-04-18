import Navbar from '@/components/Navbar';
import HeroBanner from '@/components/HeroBanner';
import MarqueeBanner from '@/components/MarqueeBanner';
import ProductGrid from '@/components/ProductGrid';
import DropTimer from '@/components/DropTimer';
import ManifestoSection from '@/components/ManifestoSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <HeroBanner />
      <MarqueeBanner />
      <DropTimer />
      <ProductGrid />
      <ManifestoSection />
      <Footer />
    </main>
  );
}
