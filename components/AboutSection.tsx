'use client';

import React, { useState } from 'react';
import { ArrowRight, ChevronUp } from 'lucide-react';
import { STITCH_IMAGES } from '@/lib/bionutrisphere-data';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const [expandedCharter, setExpandedCharter] = useState(false);

  return (
    <section
      id="about"
      className="bg-surface-container border-b border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <figure className="bg-surface border border-outline-variant rounded-xl p-2 sm:p-2.5">
            <div className="overflow-hidden rounded-lg aspect-[4/3] relative bg-sage-green">
              <ResilientImage
                src={STITCH_IMAGES.aboutDiscussion}
                alt="Indian graduate life science students discussing printed research protocols and lab notebooks"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </figure>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
            About BioNutriSphere
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-semibold text-deep-navy text-balance">
            Bridging Academic Knowledge and Practical Skills
          </h2>
          <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant text-pretty">
            BioNutriSphere is an independent educational initiative built to
            make life science learning more accessible, practical, and
            career-oriented for university students, graduates, and
            early-career researchers.
          </p>
          <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant text-pretty">
            Rather than abstract theory alone, our modules emphasize laboratory
            reasoning, quality documentation, analytical methods, and verifiable
            assessments that help learners prepare for real scientific roles.
          </p>

          {expandedCharter && (
            <div className="bg-surface border border-outline-variant rounded-lg p-4 sm:p-5 flex flex-col gap-3">
              <h3 className="font-headline text-base font-semibold text-deep-navy">
                Curriculum Design &amp; Transparency Principles
              </h3>
              <ul className="flex flex-col gap-2 font-body text-sm text-on-surface-variant">
                <li>
                  1. Applied laboratory &amp; documentation focus: every module
                  pairs scientific theory with SOPs, datasets, or quality
                  checklists.
                </li>
                <li>
                  2. Clear prerequisites &amp; outcomes: syllabi state exact
                  expected competencies before enrollment.
                </li>
                <li>
                  3. Transparent credentials: completion certificates verify
                  course mastery directly through BioNutriSphere without
                  misrepresenting university accreditation.
                </li>
              </ul>
            </div>
          )}

          <div className="pt-1">
            <button
              type="button"
              onClick={() => setExpandedCharter((prev) => !prev)}
              aria-expanded={expandedCharter}
              className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-forest-green hover:text-deep-navy transition-colors duration-200 cursor-pointer"
            >
              <span>
                {expandedCharter ? 'Show Less' : 'Learn More About Us'}
              </span>
              {expandedCharter ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
