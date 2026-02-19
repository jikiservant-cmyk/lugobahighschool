'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import {
  PlaceHolderImages,
  type ImagePlaceholder,
} from '@/lib/placeholder-images';
import { STUDENT_SERVICES } from '@/lib/constants';
import { ContactSection } from '@/components/contact-section';

function CampusLifeHero() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'campus-life-hero'
  );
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

function CampusGallerySection() {
  const images = [
    'campus-life-gallery-1',
    'campus-life-gallery-2',
    'campus-life-gallery-3',
    'campus-life-gallery-4',
  ]
    .map((id) => PlaceHolderImages.find((img) => img.id === id))
    .filter((img): img is ImagePlaceholder => !!img);

  return (
    <section className="bg-white pt-16 md:pt-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image) => (
            <div key={image.id} className="relative aspect-[4/3]">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudentServicesSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2">
          {STUDENT_SERVICES.map((service) => {
            const serviceImage = PlaceHolderImages.find(
              (img) => img.id === service.imageId
            );
            return (
              <div key={service.title}>
                <h2 className="font-headline text-3xl font-bold text-primary uppercase tracking-wider">
                  {service.title}
                </h2>
                <p className="mt-4 text-muted-foreground">
                  {service.description}
                </p>
                {serviceImage && (
                  <div className="relative mt-8 aspect-video w-full">
                    <Image
                      src={serviceImage.imageUrl}
                      alt={serviceImage.description}
                      fill
                      className="object-cover"
                      data-ai-hint={serviceImage.imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function CampusLifePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <CampusLifeHero />
        <CampusGallerySection />
        <StudentServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
