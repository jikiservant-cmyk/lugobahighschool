'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FACULTY_STAFF } from '@/lib/constants';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

function FacultyHero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'faculty-hero');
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
          Faculty & Staff
        </h1>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">
            Meet Our Team
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Our dedicated team of educators and staff are committed to providing the best learning experience for our students.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FACULTY_STAFF.map((member) => {
            const memberImage = PlaceHolderImages.find(
              (img) => img.id === member.imageId
            );
            return (
              <Card key={member.id} className="overflow-hidden text-center shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                {memberImage && (
                  <CardHeader className="p-0">
                    <div className="relative aspect-square w-full">
                      <Image
                        src={memberImage.imageUrl}
                        alt={member.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        data-ai-hint={memberImage.imageHint}
                      />
                    </div>
                  </CardHeader>
                )}
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                  <p className="mt-1 font-medium text-destructive">{member.title}</p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}


export default function FacultyStaffPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <FacultyHero />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
