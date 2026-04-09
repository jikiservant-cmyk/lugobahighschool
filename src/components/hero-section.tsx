import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'school-hero');

  return (
    <section className="relative h-[60vh] w-full md:h-[80vh]">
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
        <h3 className="text-xl font-semibold tracking-wide md:text-2xl">
          Welcome to
        </h3>
        <h2 className="scroll-trigger animate-highlight-sweep max-w-4xl text-4xl font-extrabold tracking-tight drop-shadow-lg font-headline md:text-7xl">
          Lugoba High School
        </h2>
        <div className="mt-8">
          <Link href="#contact-form">
            <Button variant="destructive" size="lg">APPLY TODAY</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
