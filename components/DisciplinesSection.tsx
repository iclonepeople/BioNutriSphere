'use client';

import React from 'react';
import {
  Dna,
  FlaskConical,
  Microscope,
  Cpu,
  Pill,
  BarChart3,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';
import {
  DISCIPLINES,
  type Discipline,
  type DisciplineId,
} from '@/lib/bionutrisphere-data';

interface DisciplinesSectionProps {
  selectedDiscipline: DisciplineId | 'all';
  onSelectDiscipline: (disciplineId: DisciplineId) => void;
}

function DisciplineIcon({ icon }: { icon: Discipline['icon'] }) {
  switch (icon) {
    case 'dna':
      return <Dna className="w-5 h-5" aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className="w-5 h-5" aria-hidden="true" />;
    case 'microscope':
      return <Microscope className="w-5 h-5" aria-hidden="true" />;
    case 'cpu':
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
    case 'pill':
      return <Pill className="w-5 h-5" aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className="w-5 h-5" aria-hidden="true" />;
  }
}

export function DisciplinesSection({
  selectedDiscipline,
  onSelectDiscipline,
}: DisciplinesSectionProps) {
  const handleSelect = (id: DisciplineId) => {
    onSelectDiscipline(id);
    const coursesEl = document.getElementById('featured-courses');
    if (coursesEl) {
      coursesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="disciplines"
      className="bg-surface-container border-b border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 flex flex-col gap-8 lg:gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
              Academic Disciplines
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-semibold text-deep-navy">
              Find Your Field of Interest
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-sm lg:text-base leading-relaxed text-on-surface-variant text-pretty">
              Structured learning pathways designed to connect university
              fundamentals with applied laboratory and computational workflows.
            </p>
          </div>
        </div>

        {/* 6-Discipline Index Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {DISCIPLINES.map((discipline) => {
            const isSelected = selectedDiscipline === discipline.id;
            const iconBg =
              discipline.tint === 'secondary'
                ? 'bg-secondary-tint text-forest-green'
                : 'bg-primary-tint text-deep-navy';

            return (
              <button
                key={discipline.id}
                type="button"
                onClick={() => handleSelect(discipline.id)}
                className={`group text-left rounded-xl p-4 sm:p-6 flex items-center lg:items-start justify-between lg:justify-start gap-4 border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer ${
                  isSelected
                    ? 'bg-surface-container border-forest-green ring-1 ring-forest-green'
                    : 'bg-surface border-outline-variant hover:border-deep-navy hover:bg-surface-container'
                }`}
              >
                <div className="flex items-center lg:items-start gap-3.5 sm:gap-4 flex-1 min-w-0">
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-md ${iconBg} flex items-center justify-center shrink-0`}
                  >
                    <DisciplineIcon icon={discipline.icon} />
                  </div>
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-base sm:text-lg font-medium text-deep-navy leading-snug">
                        {discipline.title}
                      </h3>
                      <ArrowUpRight
                        className="hidden lg:block w-4 h-4 text-on-surface-variant group-hover:text-deep-navy shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="hidden lg:block font-body text-sm text-on-surface-variant leading-relaxed">
                      {discipline.description}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="lg:hidden w-4 h-4 text-on-surface-variant shrink-0"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
