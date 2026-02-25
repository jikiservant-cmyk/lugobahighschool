'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { SchoolLogo } from './school-logo';
import { NAV_LINKS } from '@/lib/constants';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-t-4 border-primary bg-card/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <SchoolLogo className="h-16 w-auto" />
          <div className="flex flex-col justify-center">
            <span className="font-body text-lg font-bold uppercase leading-none text-foreground sm:text-xl">
              Nkoowe
            </span>
            <span className="text-xs font-light uppercase tracking-wider text-muted-foreground sm:text-sm">
              High School
            </span>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  'modern-nav-link',
                  { 'active-page': isActive },
                  { 'cta-link': link.cta }
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col gap-6 p-6">
                <Link href="/" className="flex items-center">
                  <SchoolLogo className="h-16 w-auto" />
                </Link>
                <nav className="mt-8 flex flex-col gap-4">
                  {NAV_LINKS.map((link) => (
                    <SheetClose asChild key={link.label}>
                      <Link
                        href={link.href}
                        className={cn(
                          'text-lg font-medium text-foreground/80 transition-colors hover:text-primary',
                          {
                            'text-destructive hover:text-destructive/80':
                              link.cta,
                          }
                        )}
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
