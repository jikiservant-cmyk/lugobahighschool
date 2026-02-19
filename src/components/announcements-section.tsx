import { Calendar, Megaphone } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ANNOUNCEMENTS } from '@/lib/constants';

export function AnnouncementsSection() {
  return (
    <section id="announcements" className="bg-secondary/50 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold font-headline text-primary uppercase tracking-wider md:text-4xl">
            Latest Announcements
          </h2>
          <p className="mx-auto mt-2 max-w-3xl text-lg text-foreground/80">
            Stay informed with the latest news and updates from our school.
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2 lg:grid-cols-2">
          {ANNOUNCEMENTS.map((announcement, index) => (
            <Card
              key={index}
              className="animate-fade-in shadow-lg transition-shadow duration-300 hover:shadow-xl"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="mt-1 rounded-full bg-accent/10 p-3">
                    <Megaphone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="font-headline">
                      {announcement.title}
                    </CardTitle>
                    <CardDescription className="mt-1 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {announcement.date}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="-mt-2 ml-16 text-foreground/80">
                  {announcement.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
