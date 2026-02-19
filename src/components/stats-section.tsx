import { STATS } from '@/lib/constants';

export function StatsSection() {
  return (
    <section id="stats" className="bg-white py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {STATS.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </p>
              <p className="font-headline text-5xl font-bold text-primary md:text-7xl">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
