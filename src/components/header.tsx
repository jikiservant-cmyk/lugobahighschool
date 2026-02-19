'use client';

import { Menu, Shield } from 'lucide-react';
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

export function Header() {
  const pathname = usePathname();
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/academics', label: 'Academics' },
    { href: '/faculty-and-staff', label: 'Faculty & Staff' },
    { href: '#apply-enroll', label: 'Apply & Enroll' },
    { href: '#events', label: 'Events' },
    { href: '#campus-life', label: 'Campus Life' },
    { href: '#contact-form', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-t-4 border-primary bg-card/95 backdrop-blur-sm">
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
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  'modern-nav-link',
                  { 'active-page': isActive },
                  { 'cta-link': link.label === 'Apply & Enroll' }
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
                <nav className="mt-8 flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.label}>
                      <Link
                        href={link.href}
                        className={cn(
                          'text-lg font-medium text-foreground/80 transition-colors hover:text-primary',
                          {
                            'text-destructive hover:text-destructive/80':
                              link.label === 'Apply & Enroll',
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
