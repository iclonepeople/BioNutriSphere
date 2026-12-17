'use client';

import React from 'react';
import {
  ArrowRight,
  Clock,
  BarChart2,
  Monitor,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import {
  COURSES,
  DISCIPLINES,
  type Course,
  type DisciplineId,
} from '@/lib/bionutrisphere-data';
import { ResilientImage } from './ResilientImage';

interface CoursesSectionProps {
  selectedDiscipline: DisciplineId | 'all';
  showAllCourses: boolean;
  enrolledCourseIds: string[];
  completedCourseIds: string[];
  onSelectDiscipline: (discipline: DisciplineId | 'all') => void;
  onToggleShowAll: () => void;
  onOpenCourse: (course: Course) => void;
}

export function CoursesSection({
  selectedDiscipline,
  showAllCourses,
  enrolledCourseIds,
  completedCourseIds,
  onSelectDiscipline,
  onToggleShowAll,
  onOpenCourse,
}: CoursesSectionProps) {
  const visibleCourses = COURSES.filter((course) => {
    if (selectedDiscipline !== 'all') {
      return course.disciplineId === selectedDiscipline;
    }
    return showAllCourses ? true : course.featuredOnHome;
  });

  return (
    <section
      id="featured-courses"
      className="bg-surface border-b border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 flex flex-col gap-8 lg:gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
              Sample Course Catalog
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-semibold text-deep-navy">
              Build Skills That Matter
            </h2>
            <p className="font-body text-sm lg:text-base text-on-surface-variant max-w-2xl leading-relaxed">
              Representative sample courses illustrating our curriculum
              structure, learning formats, and assessment standards while full
              cohorts are finalized.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (selectedDiscipline !== 'all') {
                onSelectDiscipline('all');
              } else {
                onToggleShowAll();
              }
            }}
            className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-forest-green hover:text-deep-navy transition-colors duration-200 shrink-0 self-start lg:self-auto cursor-pointer whitespace-nowrap"
          >
            <span>
              {selectedDiscipline !== 'all'
                ? 'View All Featured Courses'
                : showAllCourses
                  ? 'Show Featured (4)'
                  : 'View All Courses (6)'}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Discipline Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter courses by discipline"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDiscipline === 'all'}
            onClick={() => onSelectDiscipline('all')}
            className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              selectedDiscipline === 'all'
                ? 'bg-deep-navy text-on-deep-navy'
                : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:text-deep-navy'
            }`}
          >
            {showAllCourses ? 'All Courses (6)' : 'Featured (4)'}
          </button>
          {DISCIPLINES.map((discipline) => {
            const active = selectedDiscipline === discipline.id;
            return (
              <button
                key={discipline.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectDiscipline(discipline.id)}
                className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-deep-navy text-on-deep-navy'
                    : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:text-deep-navy'
                }`}
              >
                {discipline.shortTitle}
              </button>
            );
          })}
        </div>

        {/* 2x2 Editorial Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {visibleCourses.map((course) => {
            const isEnrolled = enrolledCourseIds.includes(course.id);
            const isCompleted = completedCourseIds.includes(course.id);

            return (
              <article
                key={course.id}
                className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col h-full"
              >
                <div className="aspect-video w-full overflow-hidden bg-sage-green relative">
                  <ResilientImage
                    src={course.imageUrl}
                    alt={course.imageAlt}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col justify-between gap-5 flex-1">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
                        {course.disciplineLabel}
                      </span>
                      <span className="font-label text-xs text-on-surface-variant inline-flex items-center gap-1.5">
                        {isCompleted ? (
                          <span className="inline-flex items-center gap-1 text-forest-green font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Completed
                          </span>
                        ) : isEnrolled ? (
                          <span className="text-deep-navy font-medium">
                            Enrolled · In Progress
                          </span>
                        ) : (
                          'Sample Course'
                        )}
                      </span>
                    </div>
                    <h3 className="font-headline text-lg sm:text-xl font-semibold text-deep-navy leading-snug">
                      {course.title}
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant text-pretty leading-relaxed">
                      {course.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4 pt-4 border-t border-outline-variant text-xs sm:text-sm">
                      <div className="flex items-center gap-1.5 text-on-surface-variant">
                        <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-label font-medium tabular-nums">
                          {course.duration}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-on-surface-variant">
                        <BarChart2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-label font-medium">
                          {course.level}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-on-surface-variant">
                        <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-label font-medium">
                          {course.format}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-forest-green">
                        <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-label font-medium">
                          Certificate Eligible
                        </span>
                      </div>
                    </dl>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenCourse(course)}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-surface-container text-deep-navy rounded-md border border-outline-variant hover:border-deep-navy hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy transition-colors duration-200 text-sm font-medium cursor-pointer"
                      >
                        <span>
                          {isEnrolled ? 'Continue Course & Quiz' : 'View Course'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
