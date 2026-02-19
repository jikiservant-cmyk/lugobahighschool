import { FOOTER_CONTACTS } from '@/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {FOOTER_CONTACTS.map((office) => (
            <div key={office.title}>
              <h3 className="font-semibold uppercase tracking-wider">
                {office.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-accent-foreground/80">
                <li>
                  <a
                    href={`mailto:${office.email}`}
                    className="hover:text-accent-foreground"
                  >
                    {office.email}
                  </a>
                </li>
                <li>
                  <span>{office.tel}</span>
                </li>
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-accent-foreground/20 pt-8 text-center text-sm text-accent-foreground/70">
          <p>
            &copy; {currentYear} by Brockway Community College. Powered and
            secured by Wix
          </p>
        </div>
      </div>
    </footer>
  );
}
