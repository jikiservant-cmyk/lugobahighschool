import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { Footer } from '@/components/footer';
import { StatsSection } from '@/components/stats-section';
import { EventsSection } from '@/components/events-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <EventsSection />
      </main>
      <Footer />
    </div>
  );
}
