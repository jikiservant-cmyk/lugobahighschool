import type { LucideProps } from 'lucide-react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import { Gem, Goal, History } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ABOUT_US_CONTENT } from '@/lib/constants';

const icons: {
  [key: string]: ForwardRefExoticComponent<
    Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>
  >;
} = {
  History,
  Goal,
  Gem,
};

export function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold font-headline text-primary md:text-4xl">
            About St. Gyaviira High School
          </h2>
          <p className="mx-auto mt-2 max-w-3xl text-lg text-foreground/80">
            Discover the foundation upon which our community is built.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {Object.values(ABOUT_US_CONTENT).map((item) => {
            const Icon = icons[item.icon];
            return (
              <Card
                key={item.title}
                className="flex transform flex-col items-center text-center shadow-lg transition-shadow duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <CardHeader className="items-center">
                  <div className="rounded-full bg-primary/10 p-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="mt-4 font-headline">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
