import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function GallerySection() {
  const image1 = PlaceHolderImages.find(img => img.id === 'gallery-student-walking');
  const image2 = PlaceHolderImages.find(img => img.id === 'gallery-students-on-stairs');
  const image3 = PlaceHolderImages.find(img => img.id === 'gallery-library-book');
  const image4 = PlaceHolderImages.find(img => img.id === 'gallery-woman-with-laptop');
  const image5 = PlaceHolderImages.find(img => img.id === 'gallery-computer-lab');
  const image6 = PlaceHolderImages.find(img => img.id === 'gallery-students-smiling');

  return (
    <section id="gallery" className="bg-white py-16 md:py-24">
      <div className="container mx-auto flex flex-col items-center gap-12 px-4">
        <Button asChild size="lg">
          <Link href="/events">SEE ALL EVENTS</Link>
        </Button>
        <div className="w-full max-w-6xl">
            <div className="grid auto-rows-fr grid-cols-4 gap-4 aspect-[4/2.5]">
                {image1 && (
                    <div className="relative col-span-1 row-span-1">
                    <Image
                        src={image1.imageUrl}
                        alt={image1.description}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={image1.imageHint}
                    />
                    </div>
                )}
                {image2 && (
                    <div className="relative col-span-1 row-span-1">
                    <Image
                        src={image2.imageUrl}
                        alt={image2.description}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={image2.imageHint}
                    />
                    </div>
                )}
                {image3 && (
                    <div className="relative col-span-1 row-span-2">
                    <Image
                        src={image3.imageUrl}
                        alt={image3.description}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={image3.imageHint}
                    />
                    </div>
                )}
                {image6 && (
                    <div className="relative col-span-1 row-span-2">
                    <Image
                        src={image6.imageUrl}
                        alt={image6.description}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={image6.imageHint}
                    />
                    </div>
                )}
                {image4 && (
                    <div className="relative col-span-1 row-span-1">
                    <Image
                        src={image4.imageUrl}
                        alt={image4.description}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={image4.imageHint}
                    />
                    </div>
                )}
                {image5 && (
                    <div className="relative col-span-1 row-span-1">
                    <Image
                        src={image5.imageUrl}
                        alt={image5.description}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={image5.imageHint}
                    />
                    </div>
                )}
            </div>
        </div>
      </div>
    </section>
  );
}
