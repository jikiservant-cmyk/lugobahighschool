import { Shield } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-t-4 border-accent bg-card/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Shield className="h-10 w-10 text-foreground" />
          <div>
            <h1 className="text-sm font-bold uppercase tracking-tight text-foreground">
              ST GYAVIIRA
            </h1>
            <p className="text-xs font-medium uppercase tracking-wider text-foreground/70">
              HIGH SCHOOL
            </p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link
            href="/"
            className="scroll-trigger animate-underline-slide font-semibold text-primary transition-colors hover:text-primary/90"
          >
            Home
          </Link>
          <Link
            href="#"
            className="scroll-trigger animate-underline-slide text-foreground/70 transition-colors hover:text-foreground"
          >
            Academics
          </Link>
          <Link
            href="#"
            className="scroll-trigger animate-underline-slide text-foreground/70 transition-colors hover:text-foreground"
          >
            Faculty & Staff
          </Link>
          <Link
            href="#"
            className="scroll-trigger animate-underline-slide text-foreground/70 transition-colors hover:text-foreground"
          >
            Apply & Enroll
          </Link>
          <Link
            href="#events"
            className="scroll-trigger animate-underline-slide text-foreground/70 transition-colors hover:text-foreground"
          >
            Events
          </Link>
          <Link
            href="#"
            className="scroll-trigger animate-underline-slide text-foreground/70 transition-colors hover:text-foreground"
          >
            Campus Life
          </Link>
          <Link
            href="#contact"
            className="scroll-trigger animate-underline-slide text-foreground/70 transition-colors hover:text-foreground"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
