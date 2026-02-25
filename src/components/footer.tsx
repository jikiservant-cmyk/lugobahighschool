import { SchoolLogo } from './school-logo';
import { FOOTER_CONTACTS, NAV_LINKS, SOCIAL_LINKS } from '@/lib/constants';
import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const socialIconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Facebook,
  Twitter,
  Instagram,
};

export function Footer() {
  const currentYear = new Date().getFullYear();
  const footerNavLinks = NAV_LINKS.filter(
    (link) => !link.cta && link.href.startsWith('/')
  );

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-5">
            <Link href="/" aria-label="Back to homepage">
              <SchoolLogo className="h-28 w-auto" />
            </Link>
            <p className="max-w-sm text-primary-foreground/80">
              Nkoowe High School (NHS) is a mixed secondary school dedicated to fostering a vibrant learning community where students are empowered to achieve academic excellence.
            </p>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                    aria-label={social.name}
                  >
                    <Icon className="h-6 w-6" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm lg:col-span-7 sm:grid-cols-3">
            <div>
              <h3 className="font-semibold uppercase tracking-wider">
                Explore
              </h3>
              <ul className="mt-4 space-y-3">
                {footerNavLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/80 transition-colors hover:text-primary-foreground hover:underline underline-offset-4"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold uppercase tracking-wider">
                Offices
              </h3>
              <ul className="mt-4 space-y-3">
                {FOOTER_CONTACTS.map((office) => (
                  <li key={office.title}>
                    <a
                      href={`mailto:${office.email}`}
                      className="text-primary-foreground/80 transition-colors hover:text-primary-foreground hover:underline underline-offset-4"
                    >
                      {office.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold uppercase tracking-wider">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-primary-foreground/80">
                <li>Hoima Main Road,</li>
                <li>Wakiso District, Uganda</li>
                <li className="pt-2">
                  <a href="mailto:info@nkoowehigh.com" className="transition-colors hover:text-primary-foreground hover:underline underline-offset-4">info@nkoowehigh.com</a>
                </li>
                <li>Tel: 123-456-7890</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/70">
          <p>&copy; {currentYear} Nkoowe High School. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
