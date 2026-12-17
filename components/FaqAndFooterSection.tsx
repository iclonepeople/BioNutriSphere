'use client';

import React, { useState } from 'react';
import { ChevronDown, Dna } from 'lucide-react';
import { FAQS, type DisciplineId } from '@/lib/bionutrisphere-data';

interface FaqAndFooterProps {
  onSelectDiscipline: (disciplineId: DisciplineId) => void;
  onOpenContact: () => void;
  onOpenSignIn: () => void;
  onOpenPolicy: (policyKey: string) => void;
}

export function FaqAndFooterSection({
  onSelectDiscipline,
  onOpenContact,
  onOpenSignIn,
  onOpenPolicy,
}: FaqAndFooterProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    FAQS.find((f) => f.defaultOpen)?.id ?? 'faq-1'
  );

  const handleDisciplineJump = (id: DisciplineId) => {
    onSelectDiscipline(id);
    const el = document.getElementById('featured-courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Section I: Frequently Asked Questions */}
      <section
        id="faq"
        className="bg-surface-container border-b border-outline-variant"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
              Clarity &amp; Support
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-semibold text-deep-navy">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Clear answers about eligibility, course format, assessments, and
              certificate verification.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-outline-variant rounded-xl px-4 sm:px-6 divide-y divide-outline-variant bg-surface">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${faq.id}-panel`}
                      onClick={() =>
                        setOpenFaqId((prev) =>
                          prev === faq.id ? null : faq.id
                        )
                      }
                      className="w-full flex items-center justify-between gap-4 py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy rounded cursor-pointer"
                    >
                      <span className="font-headline text-base sm:text-lg font-medium text-deep-navy leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-on-surface-variant transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`${faq.id}-panel`}
                        className="pt-2 pb-1 pr-4 sm:pr-8"
                      >
                        <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section J: Final CTA */}
      <section className="bg-deep-navy text-on-deep-navy">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-semibold text-on-deep-navy text-balance">
              Take the Next Step in Your Scientific Learning Journey.
            </h2>
            <p className="font-body text-base lg:text-lg text-sage-green max-w-2xl leading-relaxed">
              Explore structured learning programs across Biotechnology, Food
              Science, Microbiology, and Bioinformatics, or reach out with
              questions.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
            <a
              href="#featured-courses"
              className="inline-flex items-center justify-center px-6 py-3 bg-forest-green text-on-forest-green rounded-md border border-forest-green hover:bg-surface-container hover:text-deep-navy hover:border-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-container transition-colors duration-200 text-sm font-medium whitespace-nowrap shrink-0"
            >
              Explore Learning Programs
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center px-6 py-3 bg-transparent text-on-deep-navy rounded-md border border-sage-green/60 hover:bg-sage-green hover:text-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-container transition-colors duration-200 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Section K: Multi-Column Footer */}
      <footer
        id="footer"
        className="bg-surface-container border-t border-outline-variant"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-10 lg:py-12 flex flex-col gap-10">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-8">
            {/* Brand Column */}
            <div className="col-span-2 lg:col-span-4 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-7 h-7 rounded-md bg-deep-navy flex items-center justify-center text-sage-green shrink-0"
                  aria-hidden="true"
                >
                  <Dna className="w-3.5 h-3.5" />
                </span>
                <span className="font-headline text-lg font-semibold text-deep-navy">
                  BioNutriSphere
                </span>
              </div>
              <p className="font-body text-sm text-on-surface-variant max-w-xs leading-relaxed">
                Learn. Explore. Grow. An independent educational and skill
                development platform for life science students and early-career
                professionals.
              </p>
            </div>

            {/* Explore */}
            <div className="col-span-1 lg:col-span-2 flex flex-col gap-2.5">
              <h3 className="font-label text-xs sm:text-sm font-medium text-deep-navy">
                Explore
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-sm text-on-surface-variant">
                <li>
                  <a href="#top" className="hover:text-deep-navy">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-deep-navy">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#workshops" className="hover:text-deep-navy">
                    Workshops
                  </a>
                </li>
                <li>
                  <a
                    href="#verify-certificate"
                    className="hover:text-deep-navy"
                  >
                    Verify Certificate
                  </a>
                </li>
              </ul>
            </div>

            {/* Learning Programs */}
            <div className="col-span-1 lg:col-span-2 flex flex-col gap-2.5">
              <h3 className="font-label text-xs sm:text-sm font-medium text-deep-navy">
                Learning Programs
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-sm text-on-surface-variant">
                <li>
                  <button
                    type="button"
                    onClick={() => handleDisciplineJump('biotechnology')}
                    className="hover:text-deep-navy text-left cursor-pointer"
                  >
                    Biotechnology
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleDisciplineJump('food-science')}
                    className="hover:text-deep-navy text-left cursor-pointer"
                  >
                    Food Science
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleDisciplineJump('microbiology')}
                    className="hover:text-deep-navy text-left cursor-pointer"
                  >
                    Microbiology
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleDisciplineJump('bioinformatics')}
                    className="hover:text-deep-navy text-left cursor-pointer"
                  >
                    Bioinformatics
                  </button>
                </li>
              </ul>
            </div>

            {/* Student Resources */}
            <div className="col-span-1 lg:col-span-2 flex flex-col gap-2.5">
              <h3 className="font-label text-xs sm:text-sm font-medium text-deep-navy">
                Student Resources
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-sm text-on-surface-variant">
                <li>
                  <a href="#resources" className="hover:text-deep-navy">
                    Editorial Articles
                  </a>
                </li>
                <li>
                  <a href="#learning-journey" className="hover:text-deep-navy">
                    Learning Structure
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-deep-navy">
                    FAQs
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSignIn}
                    className="hover:text-deep-navy text-left cursor-pointer"
                  >
                    Student Sign In
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact & Channels */}
            <div className="col-span-1 lg:col-span-2 flex flex-col gap-2.5">
              <h3 className="font-label text-xs sm:text-sm font-medium text-deep-navy">
                Contact
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-sm text-on-surface-variant">
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="hover:text-deep-navy text-left cursor-pointer"
                  >
                    Official Contact Form
                  </button>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-deep-navy"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-deep-navy"
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-deep-navy"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal & Independent Initiative Disclosure */}
          <div className="pt-6 border-t border-outline-variant flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-body text-xs sm:text-sm text-on-surface-variant">
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-deep-navy cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('terms')}
                  className="hover:text-deep-navy cursor-pointer"
                >
                  Terms and Conditions
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('certificate')}
                  className="hover:text-deep-navy cursor-pointer"
                >
                  Certificate Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('refund')}
                  className="hover:text-deep-navy cursor-pointer"
                >
                  Refund Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('disclaimer')}
                  className="hover:text-deep-navy cursor-pointer"
                >
                  Disclaimer
                </button>
              </div>
              <span className="font-body text-xs sm:text-sm text-on-surface-variant">
                © 2026 BioNutriSphere. All rights reserved.
              </span>
            </div>
            <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              BioNutriSphere is an independent educational initiative. Sample
              courses, workshops, and certificate records shown on this page
              are illustrative. Documentary photographs are used for editorial
              context and do not represent BioNutriSphere&apos;s actual
              facilities or faculty.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
