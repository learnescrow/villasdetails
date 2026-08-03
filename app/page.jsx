import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import FutureSection from '@/components/FutureSection';
import WorkCarousel from '@/components/WorkCarousel';
import TeamSection from '@/components/TeamSection';
import ServicesSection from '@/components/ServicesSection';
import ClientsSection from '@/components/ClientsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-dark overflow-x-hidden">
      <Navbar />
      <Hero />
      <Marquee />
      <FutureSection />
      <WorkCarousel />
      <TeamSection />
      <ServicesSection />
      <ClientsSection />
      <Footer />
    </main>
  );
}
