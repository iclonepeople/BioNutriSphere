import type { Metadata } from 'next';
import { Manrope, DM_Sans } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BioNutriSphere — Learn. Explore. Grow. | Life Science Education',
  description:
    'Explore practical, career-focused learning in Biotechnology, Food Science, Microbiology, Bioinformatics, and allied Life Sciences through structured courses and educational programs.',
  openGraph: {
    title: 'BioNutriSphere — Learn. Explore. Grow. | Life Science Education',
    description:
      'Independent life science education and skill development platform offering structured courses, live workshops, study guides, and verifiable completion certificates.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BioNutriSphere — Learn. Explore. Grow. | Life Science Education',
    description:
      'Independent life science education and skill development platform offering structured courses, live workshops, and verifiable completion certificates.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-sage-green selection:text-deep-navy"
      >
        {children}
      </body>
    </html>
  );
}
