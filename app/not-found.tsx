import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-surface text-on-surface flex items-center justify-center px-6 py-16">
      <div className="max-w-md w-full bg-surface-container border border-outline-variant rounded-xl p-8 flex flex-col gap-4 text-center">
        <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
          BioNutriSphere
        </span>
        <h1 className="font-headline text-2xl font-semibold text-deep-navy">
          Page Not Found
        </h1>
        <p className="font-body text-sm text-on-surface-variant leading-relaxed">
          The page you requested could not be found. Return to the main
          BioNutriSphere catalog to explore courses, workshops, and certificate
          verification.
        </p>
        <Link
          href="/"
          className="mt-2 inline-flex items-center justify-center px-5 py-2.5 bg-forest-green text-on-forest-green rounded-md hover:bg-deep-navy transition-colors duration-200 text-sm font-medium"
        >
          Back to Homepage
        </Link>
      </div>
    </main>
  );
}
