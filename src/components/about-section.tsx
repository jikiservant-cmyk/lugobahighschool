import { Button } from '@/components/ui/button';

export function AboutSection() {
  const programItems = [
    { title: 'FINANCIAL AID', bg: 'bg-secondary', text: 'text-secondary-foreground' },
    { title: 'PROGRAMS', bg: 'bg-accent', text: 'text-accent-foreground' },
    { title: 'STUDENT SERVICES', bg: 'bg-primary', text: 'text-primary-foreground' },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 lg:gap-20">
        <div className="space-y-5">
          <h2 className="font-headline text-4xl font-bold text-foreground uppercase tracking-wider">
            Why st gyaviira high school?
          </h2>
          <p className="scroll-trigger animate-fade-in-up text-lg text-muted-foreground">
            At St. Gyaviira High School, we are dedicated to fostering a vibrant learning community where students are empowered to achieve academic excellence and develop strong moral character. Our holistic approach to education combines rigorous academic programs with a rich array of extracurricular activities, ensuring that every student discovers their potential and prepares for a successful future.
          </p>
          <Button className="px-8 py-3 font-semibold" variant="default">
            READ MORE
          </Button>
        </div>
        <div className="flex flex-col">
          {programItems.map((item, index) => (
            <div
              key={item.title}
              className={`scroll-trigger animate-list-item-fade-up ${item.bg} p-8 ${item.text}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <p className="text-lg font-medium">0{index + 1}.</p>
              <h3 className="text-2xl font-bold">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
