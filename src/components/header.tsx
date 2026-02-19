import { School } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-primary">
          <School className="h-8 w-8" />
          <h1 className="text-xl font-bold font-headline text-primary md:text-2xl">
            St. Gyaviira High School
          </h1>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link
            href="#about"
            className="text-foreground/80 transition-colors hover:text-foreground"
          >
            About Us
          </Link>
          <Link
            href="#announcements"
            className="text-foreground/80 transition-colors hover:text-foreground"
          >
            Announcements
          </Link>
          <Link
            href="#contact"
            className="text-foreground/80 transition-colors hover:text-foreground"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
