import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ScrollAnimator } from '@/components/scroll-animator';

export const metadata: Metadata = {
  title: 'Lugoba High School',
  description: 'Lugoba High School is a mixed secondary school in Wakiso District, Uganda, providing O and A level education to over 650 students with a focus on holistic support.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Oswald:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-background text-foreground antialiased">
        <ScrollAnimator />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
