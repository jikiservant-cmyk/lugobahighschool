'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { PROGRAMS, ACADEMIC_OPTIONS } from '@/lib/constants';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Award,
  Briefcase,
  Globe,
  GraduationCap,
  Laptop,
  MessageSquare,
  type LucideIcon,
} from 'lucide-react';
import { ContactSection } from '@/components/contact-section';

const iconMap: { [key: string]: LucideIcon } = {
  Laptop,
  GraduationCap,
  Award,
  Globe,
  Briefcase,
  MessageSquare,
};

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
        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight drop-shadow-lg font-headline uppercase tracking-wider md:text-7xl">
          Our Programs
        </h1>
      </div>
    </section>
  );
}

function ProgramsSection() {
  const oLevelPrograms = PROGRAMS.filter((p) => p.level === 'O-Level');
  const aLevelArtsPrograms = PROGRAMS.filter(
    (p) => p.level === 'A-Level' && p.category === 'Arts'
  );
  const aLevelSciencePrograms = PROGRAMS.filter(
    (p) => p.level === 'A-Level' && p.category === 'Sciences'
  );

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <Accordion
          type="single"
          collapsible
          className="w-full space-y-8"
          defaultValue="o-level"
        >
          <AccordionItem value="o-level">
            <AccordionTrigger className="py-0 hover:no-underline">
              <h2 className="font-headline text-3xl font-bold text-primary uppercase tracking-wider md:text-4xl">
                O-Level Subjects
              </h2>
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid grid-cols-1 gap-x-8 gap-y-12 pt-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {oLevelPrograms.map((program) => (
                  <div key={program.id} className="flex flex-col items-start">
                    <div>
                      <p className="text-4xl font-bold text-foreground">
                        {String(program.id).padStart(2, '0')}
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
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="a-level">
            <AccordionTrigger className="py-0 hover:no-underline">
              <h2 className="font-headline text-3xl font-bold text-primary uppercase tracking-wider md:text-4xl">
                A-Level Subjects
              </h2>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-12 pt-8">
                <div>
                  <h3 className="mb-6 text-2xl font-bold text-foreground">
                    Arts Combinations
                  </h3>
                  <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {aLevelArtsPrograms.map((program) => (
                      <div key={program.id} className="flex flex-col">
                        <h4 className="text-lg font-semibold text-foreground">
                          {program.title}
                        </h4>
                        <div className="mt-auto pt-3">
                          <Button
                            variant="link"
                            className="p-0 text-sm text-destructive hover:text-destructive/80"
                          >
                            Learn More
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="mb-6 text-2xl font-bold text-foreground">
                    Science Combinations
                  </h3>
                  <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {aLevelSciencePrograms.map((program) => (
                      <div key={program.id} className="flex flex-col">
                        <h4 className="text-lg font-semibold text-foreground">
                          {program.title}
                        </h4>
                        <div className="mt-auto pt-3">
                          <Button
                            variant="link"
                            className="p-0 text-sm text-destructive hover:text-destructive/80"
                          >
                            Learn More
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}

function AcademicOptionsSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-3xl font-bold text-primary uppercase tracking-wider md:text-4xl">
            Our Academic Options
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-3">
          {ACADEMIC_OPTIONS.map((option, index) => {
            const Icon = iconMap[option.icon];
            return (
              <div
                key={option.title}
                className="scroll-trigger animate-staggered-bounce-in flex items-start gap-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {Icon && (
                  <div className="mt-1">
                    <Icon className="h-7 w-7 text-destructive" />
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-bold text-destructive">
                    {option.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    {option.description}
                  </p>
                </div>
              </div>
            );
          })}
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
        <AcademicOptionsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
