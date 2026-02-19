import { Mail, MapPin, Phone, School } from 'lucide-react';
import Link from 'next/link';
import { CONTACT_INFO } from '@/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <School className="h-8 w-8" />
              <h2 className="text-xl font-bold font-headline">
                St. Gyaviira High School
              </h2>
            </Link>
            <p className="text-primary-foreground/80">
              Nurturing Minds, Building Futures.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start">
                <MapPin className="mr-3 mt-1 h-5 w-5 shrink-0" />
                <span className="text-primary-foreground/80">
                  {CONTACT_INFO.address}
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 h-5 w-5 shrink-0" />
                <span className="text-primary-foreground/80">
                  {CONTACT_INFO.phone}
                </span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3 h-5 w-5 shrink-0" />
                <span className="text-primary-foreground/80">
                  {CONTACT_INFO.email}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="#about"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#events"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="#gallery"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/70">
          <p>
            &copy; {currentYear} St. Gyaviira High School. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
