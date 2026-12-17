import type { Metadata } from 'next';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import './globals.css';

const siteUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : process.env.APP_URL?.startsWith('http')
        ? process.env.APP_URL
        : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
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
    <html lang="en" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-sage-green selection:text-deep-navy"
      >
        {children}
      </body>
    </html>
  );
}
