'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FACULTY_STAFF, STAFF_MEMBERS } from '@/lib/constants';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ContactSection } from '@/components/contact-section';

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
        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight drop-shadow-lg font-headline uppercase tracking-wider md:text-7xl">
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
          <h2 className="font-headline text-3xl font-bold text-primary uppercase tracking-wider md:text-4xl">
            Our Faculty Members
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            I'm a paragraph. Click here to add your own text and edit me. It's easy. Just click "Edit Text" or double click me to add your own content and make changes to the font. I'm a great place for you to tell a story and let your users know a little more about you.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FACULTY_STAFF.map((member) => {
            const memberImage = PlaceHolderImages.find(
              (img) => img.id === member.imageId
            );
            return (
              <Card key={member.id} className="overflow-hidden text-center shadow-lg">
                {memberImage && (
                  <CardHeader className="p-0">
                    <div className="relative aspect-square w-full">
                      <Image
                        src={memberImage.imageUrl}
                        alt={member.name}
                        fill
                        className="object-cover grayscale"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        data-ai-hint={memberImage.imageHint}
                      />
                    </div>
                  </CardHeader>
                )}
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                  <p className="mt-1 font-medium text-destructive">{member.title}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StaffSection() {
  return (
    <section className="bg-white pb-16 md:pb-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-3xl font-bold text-primary uppercase tracking-wider md:text-4xl">
            Our Staff Members
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            I'm a paragraph. Click here to add your own text and edit me. It's easy. Just click "Edit Text" or double click me to add your own content and make changes to the font. I'm a great place for you to tell a story and let your users know a little more about you.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {STAFF_MEMBERS.map((member) => (
            <div key={member.name} className="rounded-lg border bg-muted p-6">
              <p className="text-sm font-medium text-muted-foreground">{member.title}</p>
              <h3 className="mt-2 text-3xl font-bold leading-tight text-foreground">{member.name}</h3>
              <a href={`mailto:${member.email}`} className="mt-4 inline-block text-sm font-medium text-destructive hover:text-destructive/80">
                {member.email}
              </a>
            </div>
          ))}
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
        <StaffSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
