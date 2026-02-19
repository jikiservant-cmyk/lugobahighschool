'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { STUDENT_SERVICES } from '@/lib/constants';

function CampusLifeHero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'campus-life-hero');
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
        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight drop-shadow-lg font-headline uppercase tracking-wider md:text-7xl">
          Student Services
        </h1>
      </div>
    </section>
  );
}

function StudentServicesSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STUDENT_SERVICES.map((service) => (
            <div key={service.title}>
              <h2 className="font-headline text-2xl font-bold text-primary uppercase tracking-wider">
                {service.title}
              </h2>
              <p className="mt-4 text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function CampusLifePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <CampusLifeHero />
        <StudentServicesSection />
      </main>
      <Footer />
    </div>
  );
}
