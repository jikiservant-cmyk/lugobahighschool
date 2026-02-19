import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { PROGRAMS } from '@/lib/constants';

function AcademicsHero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'school-hero');
  return (
    <section className="relative h-[50vh] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center p-4 text-center text-white">
        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight drop-shadow-lg font-headline md:text-7xl">
          Our Programs
        </h1>
      </div>
    </section>
  );
}

function ProgramsSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {PROGRAMS.map((program) => (
            <div key={program.id} className="flex flex-col items-start">
              <div>
                <p className="text-4xl font-bold text-foreground">
                  {program.id}
                </p>
                <h3 className="mt-2 text-xl font-bold text-foreground">
                  {program.title}
                </h3>
              </div>
              <div className="mt-auto pt-4">
                <Button
                  variant="link"
                  className="p-0 text-destructive hover:text-destructive/80"
                >
                  Learn More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AcademicsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <AcademicsHero />
        <ProgramsSection />
      </main>
      <Footer />
    </div>
  );
}
