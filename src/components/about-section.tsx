import { Button } from '@/components/ui/button';

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 lg:gap-20">
        <div className="space-y-5">
          <h2 className="font-headline text-4xl font-bold text-foreground">
            Why st gyaviira high school?
          </h2>
          <p className="text-lg text-muted-foreground">
            I'm a paragraph. Click here to add your own text and edit me. It's
            easy. Just click "Edit Text" or double click me to add your own
            content and make changes to the font. I'm a great place for you to
            tell a story and let your users know a little more about you.
          </p>
          <Button className="px-8 py-3 font-semibold" variant="default">
            READ MORE
          </Button>
        </div>
        <div className="flex flex-col">
          <div className="bg-secondary p-8 text-secondary-foreground">
            <p className="text-lg font-medium">01.</p>
            <h3 className="text-2xl font-bold">FINANCIAL AID</h3>
          </div>
          <div className="bg-accent p-8 text-accent-foreground">
            <p className="text-lg font-medium">02.</p>
            <h3 className="text-2xl font-bold">PROGRAMS</h3>
          </div>
          <div className="bg-primary p-8 text-primary-foreground">
            <p className="text-lg font-medium">03.</p>
            <h3 className="text-2xl font-bold">STUDENT SERVICES</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
