'use client';

import { Shield } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '#', label: 'Academics' },
    { href: '#', label: 'Faculty & Staff' },
    { href: '#', label: 'Apply & Enroll' },
    { href: '#events', label: 'Events' },
    { href: '#', label: 'Campus Life' },
    { href: '#contact-form', label: 'Contact' },
  ];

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
          {navLinks.map((link) => {
            const isActive = link.href === '/' && pathname === '/';
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn('modern-nav-link', { 'active-page': isActive })}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
