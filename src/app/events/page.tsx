'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { EVENTS } from '@/lib/constants';
import { ContactSection } from '@/components/contact-section';

function EventsHero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'events-hero');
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
          Events
        </h1>
      </div>
    </section>
  );
}

function EventsList() {
    return (
        <section className="bg-white py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="space-y-8">
                    {EVENTS.map((event, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-start justify-between gap-4 border-b border-border pb-8 md:flex-row md:items-center"
                        >
                            <div>
                                <p className="text-sm font-medium text-primary">{event.date}</p>
                                <p className="text-lg font-semibold text-foreground">
                                    {event.title} / {event.location}
                                </p>
                            </div>
                            <Button className="shrink-0 mt-4 md:mt-0" variant="destructive" size="lg">
                                REGISTER NOW
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function EventsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <EventsHero />
        <EventsList />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
