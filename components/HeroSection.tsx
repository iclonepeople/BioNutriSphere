'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { STITCH_IMAGES } from '@/lib/bionutrisphere-data';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section className="bg-surface border-b border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col gap-5 lg:gap-6">
          <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
            Life Science Education &amp; Skill Development
          </span>
          <h1 className="font-headline text-[32px] leading-[38px] lg:text-[48px] lg:leading-[56px] tracking-[-0.5px] lg:tracking-[-0.75px] font-semibold text-deep-navy text-balance">
            Building Knowledge. Developing Skills. Shaping Scientific Careers.
          </h1>
          <p className="font-body text-base lg:text-lg leading-relaxed text-on-surface-variant text-pretty max-w-xl">
            Explore practical, career-focused learning in Biotechnology, Food
            Science, Microbiology, Bioinformatics, and allied Life Sciences
            through structured courses and educational programs.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <a
              href="#featured-courses"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-forest-green text-on-forest-green rounded-md border border-forest-green hover:bg-deep-navy hover:border-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy focus-visible:ring-offset-2 transition-colors duration-200 text-sm font-medium whitespace-nowrap shrink-0"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center px-6 py-3 bg-surface-container text-deep-navy rounded-md border border-outline-variant hover:border-deep-navy hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy focus-visible:ring-offset-2 transition-colors duration-200 text-sm font-medium whitespace-nowrap shrink-0"
            >
              <span>Discover BioNutriSphere</span>
            </a>
          </div>
        </div>

        {/* Right Column: Documentary Laboratory Photography */}
        <div className="lg:col-span-6">
          <figure className="bg-surface-container border border-outline-variant rounded-xl p-2 sm:p-2.5">
            <div className="overflow-hidden rounded-lg aspect-[4/3] relative bg-sage-green">
              <ResilientImage
                src={STITCH_IMAGES.heroLab}
                alt="Indian university life science students collaborating at a laboratory bench with a microscope and glassware"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <figcaption className="px-2 pt-2.5 pb-1 flex flex-wrap items-center justify-between gap-2">
              <span className="font-body text-xs sm:text-sm text-on-surface-variant">
                Collaborative laboratory practice across core life science
                disciplines.
              </span>
              <span className="font-label text-xs text-on-surface-variant shrink-0">
                Illustrative photography
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
