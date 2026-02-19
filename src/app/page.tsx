import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { AnnouncementsSection } from '@/components/announcements-section';
import { AiSuggestionTool } from '@/components/ai-suggestion-tool';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <AnnouncementsSection />
        <AiSuggestionTool />
      </main>
      <Footer />
    </div>
  );
}
