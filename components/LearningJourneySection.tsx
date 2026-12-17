'use client';

import React from 'react';
import { Search, BookOpen, CheckSquare, Award } from 'lucide-react';
import { LEARNING_STEPS, type LearningStep } from '@/lib/bionutrisphere-data';

function StepIcon({ icon }: { icon: LearningStep['icon'] }) {
  switch (icon) {
    case 'search':
      return <Search className="w-4 h-4" aria-hidden="true" />;
    case 'book':
      return <BookOpen className="w-4 h-4" aria-hidden="true" />;
    case 'check':
      return <CheckSquare className="w-4 h-4" aria-hidden="true" />;
    case 'award':
      return <Award className="w-4 h-4" aria-hidden="true" />;
  }
}

export function LearningJourneySection() {
  return (
    <section
      id="learning-journey"
      className="bg-surface border-b border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 flex flex-col gap-8 lg:gap-12">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
            Learning Methodology
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-semibold text-deep-navy">
            A Structured Approach to Learning
          </h2>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {LEARNING_STEPS.map((step) => (
            <li
              key={step.number}
              className="bg-surface-container border border-outline-variant rounded-xl p-5 sm:p-6 flex flex-col gap-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-xs sm:text-sm font-medium text-forest-green tabular-nums">
                  {step.number}
                </span>
                <div className="w-9 h-9 rounded-md bg-secondary-tint text-forest-green flex items-center justify-center shrink-0">
                  <StepIcon icon={step.icon} />
                </div>
              </div>
              <a
                href={`#${step.targetId}`}
                className="font-headline text-base sm:text-lg font-medium text-deep-navy hover:text-forest-green transition-colors duration-200 leading-snug"
              >
                {step.title}
              </a>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
