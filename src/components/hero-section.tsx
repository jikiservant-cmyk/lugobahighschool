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
        <h2 className="scroll-trigger animate-highlight-sweep max-w-4xl text-4xl font-extrabold tracking-tight drop-shadow-lg font-headline md:text-7xl">
          2026 Applications Are Now Open
        </h2>
        <div className="mt-8">
          <Link href="#contact-form">
            <Button variant="destructive" size="lg" className="scroll-trigger animate-bounce-in">APPLY TODAY</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
