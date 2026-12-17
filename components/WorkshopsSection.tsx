'use client';

import React, { useState } from 'react';
import { Calendar, Video, ArrowRight, CheckCircle2 } from 'lucide-react';
import { UPCOMING_WORKSHOPS, type Workshop } from '@/lib/bionutrisphere-data';
import { ResilientImage } from './ResilientImage';

interface WorkshopsSectionProps {
  registeredWorkshopIds: string[];
  onRegisterWorkshop: (workshop: Workshop) => void;
}

export function WorkshopsSection({
  registeredWorkshopIds,
  onRegisterWorkshop,
}: WorkshopsSectionProps) {
  const [viewMode, setViewMode] = useState<'scheduled' | 'empty'>('scheduled');

  return (
    <section
      id="workshops"
      className="bg-surface-container border-b border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 flex flex-col gap-6 lg:gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
              Live Sessions &amp; Seminars
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-semibold text-deep-navy">
              Upcoming Workshops
            </h2>
          </div>

          {/* Interactive State Switcher to preview scheduled vs empty state */}
          <div
            className="inline-flex items-center bg-surface border border-outline-variant rounded-md p-1 gap-1 self-start sm:self-auto"
            role="tablist"
            aria-label="Workshop state view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'scheduled'}
              onClick={() => setViewMode('scheduled')}
              className={`px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                viewMode === 'scheduled'
                  ? 'bg-surface-container text-deep-navy border border-outline-variant'
                  : 'text-on-surface-variant hover:text-deep-navy'
              }`}
            >
              Sample Schedule
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'empty'}
              onClick={() => setViewMode('empty')}
              className={`px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                viewMode === 'empty'
                  ? 'bg-surface-container text-deep-navy border border-outline-variant'
                  : 'text-on-surface-variant hover:text-deep-navy'
              }`}
            >
              Empty State
            </button>
          </div>
        </div>

        {viewMode === 'scheduled' ? (
          <div className="flex flex-col divide-y divide-outline-variant border border-outline-variant rounded-xl bg-surface overflow-hidden">
            {UPCOMING_WORKSHOPS.map((workshop) => {
              const isRegistered = registeredWorkshopIds.includes(workshop.id);

              return (
                <article
                  key={workshop.id}
                  className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center"
                >
                  <div className="lg:col-span-3">
                    <div className="aspect-video w-full overflow-hidden rounded-lg border border-outline-variant relative bg-sage-green">
                      <ResilientImage
                        src={workshop.imageUrl}
                        alt={workshop.imageAlt}
                        sizes="(max-width: 1024px) 100vw, 25vw"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-6 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2 font-label text-xs">
                      <span className="font-medium uppercase tracking-wider text-forest-green">
                        {workshop.tag}
                      </span>
                      <span aria-hidden="true" className="text-outline">
                        ·
                      </span>
                      {isRegistered ? (
                        <span className="inline-flex items-center gap-1 font-medium text-forest-green">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Seat Reserved
                        </span>
                      ) : (
                        <span className="font-medium text-deep-navy">
                          {workshop.status}
                        </span>
                      )}
                    </div>

                    <h3 className="font-headline text-lg sm:text-xl font-semibold text-deep-navy leading-snug">
                      {workshop.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-on-surface-variant text-xs sm:text-sm pt-1">
                      <span className="inline-flex items-center gap-1.5 font-label font-medium tabular-nums">
                        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {workshop.dateRange}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-label font-medium">
                        <Video className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {workshop.sessionType}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-3 flex lg:justify-end">
                    <button
                      type="button"
                      onClick={() => onRegisterWorkshop(workshop)}
                      className={`w-full lg:w-auto inline-flex items-center justify-center px-6 py-3 rounded-md border text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                        isRegistered
                          ? 'bg-surface-container text-deep-navy border-forest-green hover:bg-secondary-tint'
                          : 'bg-forest-green text-on-forest-green border-forest-green hover:bg-deep-navy hover:border-deep-navy'
                      }`}
                    >
                      {isRegistered ? 'View Registration' : 'Register Now'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="border border-outline-variant rounded-xl bg-surface p-8 sm:p-12 flex flex-col items-center text-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-surface-container border border-outline-variant flex items-center justify-center text-deep-navy">
              <Calendar className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-xl font-semibold text-deep-navy">
              No Upcoming Workshops Currently Scheduled
            </h3>
            <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
              New live sessions in Biotechnology, Food Science, and
              Bioinformatics are announced periodically. Explore our self-paced
              sample courses in the meantime.
            </p>
            <a
              href="#featured-courses"
              className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-forest-green hover:text-deep-navy transition-colors duration-200"
            >
              <span>Browse Sample Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
