import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'school-hero');

  return (
    <section className="relative h-[60vh] w-full md:h-[70vh]">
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
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative flex h-full flex-col items-center justify-center p-4 text-center text-primary-foreground">
        <h2 className="text-4xl font-bold drop-shadow-lg font-headline md:text-6xl">
          Welcome to Gyaviira Connect
        </h2>
        <p className="mt-4 max-w-2xl text-lg drop-shadow md:text-xl">
          Your portal to all things St. Gyaviira High School. Discover our
          mission, stay updated with announcements, and connect with us.
        </p>
        <div className="mt-8">
          <Link href="#ai-suggester">
            <Button size="lg" variant="secondary">
              Find Information Fast
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
