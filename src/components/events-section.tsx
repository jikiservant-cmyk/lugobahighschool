import { Button } from '@/components/ui/button';
import { EVENTS } from '@/lib/constants';

export function EventsSection() {
  return (
    <section id="events" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-12">
            <h2 className="font-headline text-3xl font-bold text-primary uppercase tracking-wider">
                Upcoming Events
            </h2>
            <div className="mt-2 h-1 w-20 bg-primary"></div>
        </div>
        <div className="space-y-8">
          {EVENTS.map((event, index) => (
            <div
              key={index}
              className="flex flex-col items-start justify-between gap-4 border-b border-gray-200 pb-8 md:flex-row md:items-center"
            >
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">{event.date}</p>
                  <p className="font-semibold text-foreground">
                    {event.title}
                  </p>
                </div>
              </div>
              <Button className="shrink-0" variant="default" size="lg">
                REGISTER NOW
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
