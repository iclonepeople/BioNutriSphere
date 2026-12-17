'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, Dna, User } from 'lucide-react';

interface SiteHeaderProps {
  learnerName: string | null;
  enrolledCount: number;
  onOpenSignIn: () => void;
}

export function SiteHeader({
  learnerName,
  enrolledCount,
  onOpenSignIn,
}: SiteHeaderProps) {
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCoursesDropdownOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setCoursesDropdownOpen(false);
        setMobileDrawerOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = () => {
    setCoursesDropdownOpen(false);
    setMobileDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-container border-b border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy rounded-md shrink-0 whitespace-nowrap"
        >
          <span
            className="w-8 h-8 rounded-lg bg-deep-navy flex items-center justify-center text-sage-green shrink-0"
            aria-hidden="true"
          >
            <Dna className="w-4 h-4" />
          </span>
          <span className="font-headline text-lg font-semibold tracking-tight text-deep-navy whitespace-nowrap">
            BioNutriSphere
          </span>
        </a>

        {/* Zone 2: Desktop Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          <a
            href="#top"
            className="text-deep-navy border-b-2 border-forest-green py-1 whitespace-nowrap shrink-0"
          >
            Home
          </a>
          <a
            href="#about"
            className="text-on-surface-variant hover:text-deep-navy transition-colors duration-200 py-1 whitespace-nowrap shrink-0"
          >
            About
          </a>

          {/* Accessible Dropdown Menu for Courses */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={coursesDropdownOpen}
              aria-controls="courses-dropdown"
              onClick={() => setCoursesDropdownOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 text-on-surface-variant hover:text-deep-navy transition-colors duration-200 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Courses</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  coursesDropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {coursesDropdownOpen && (
              <div
                id="courses-dropdown"
                className="absolute left-0 top-full mt-2 w-64 bg-surface-container border border-outline-variant rounded-lg p-2 shadow-sm z-50"
              >
                <a
                  href="#disciplines"
                  onClick={handleLinkClick}
                  className="block px-4 py-2 rounded-md text-sm font-medium text-deep-navy hover:bg-surface transition-colors duration-150"
                >
                  All Learning Disciplines
                </a>
                <a
                  href="#featured-courses"
                  onClick={handleLinkClick}
                  className="block px-4 py-2 rounded-md text-sm font-medium text-deep-navy hover:bg-surface transition-colors duration-150"
                >
                  Featured Sample Courses
                </a>
                <a
                  href="#learning-journey"
                  onClick={handleLinkClick}
                  className="block px-4 py-2 rounded-md text-sm font-medium text-deep-navy hover:bg-surface transition-colors duration-150"
                >
                  Learning Structure
                </a>
              </div>
            )}
          </div>

          <a
            href="#workshops"
            className="text-on-surface-variant hover:text-deep-navy transition-colors duration-200 py-1 whitespace-nowrap shrink-0"
          >
            Workshops
          </a>
          <a
            href="#resources"
            className="text-on-surface-variant hover:text-deep-navy transition-colors duration-200 py-1 whitespace-nowrap shrink-0"
          >
            Resources
          </a>
          <a
            href="#verify-certificate"
            className="text-on-surface-variant hover:text-deep-navy transition-colors duration-200 py-1 whitespace-nowrap shrink-0"
          >
            Verify Certificate
          </a>
        </nav>

        {/* Zone 3: Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSignIn}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-transparent text-deep-navy rounded-md hover:bg-sage-green/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy transition-colors duration-200 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="w-4 h-4 text-forest-green" aria-hidden="true" />
            <span>
              {learnerName
                ? `${learnerName.split(' ')[0]} (${enrolledCount})`
                : 'Sign In'}
            </span>
          </button>
          <a
            href="#featured-courses"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-forest-green text-on-forest-green rounded-md border border-forest-green hover:bg-deep-navy hover:border-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy focus-visible:ring-offset-2 transition-colors duration-200 text-sm font-medium whitespace-nowrap shrink-0"
          >
            Explore Courses
          </a>
        </div>

        {/* Mobile Right Actions */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href="#featured-courses"
            className="px-3.5 py-2 bg-forest-green text-on-forest-green rounded-md text-xs font-medium whitespace-nowrap shrink-0"
          >
            Courses
          </a>
          <button
            type="button"
            aria-label={mobileDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileDrawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 bg-surface-container text-deep-navy rounded-md border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer"
          >
            {mobileDrawerOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileDrawerOpen && (
        <div
          id="mobile-drawer"
          className="lg:hidden bg-surface-container border-t border-outline-variant px-4 py-5 flex flex-col gap-4"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-outline-variant"
          >
            <a
              href="#top"
              onClick={handleLinkClick}
              className="py-3 text-sm font-medium text-deep-navy"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={handleLinkClick}
              className="py-3 text-sm font-medium text-on-surface-variant"
            >
              About
            </a>
            <a
              href="#featured-courses"
              onClick={handleLinkClick}
              className="py-3 text-sm font-medium text-on-surface-variant"
            >
              Courses
            </a>
            <a
              href="#workshops"
              onClick={handleLinkClick}
              className="py-3 text-sm font-medium text-on-surface-variant"
            >
              Workshops
            </a>
            <a
              href="#resources"
              onClick={handleLinkClick}
              className="py-3 text-sm font-medium text-on-surface-variant"
            >
              Resources
            </a>
            <a
              href="#verify-certificate"
              onClick={handleLinkClick}
              className="py-3 text-sm font-medium text-on-surface-variant"
            >
              Verify Certificate
            </a>
          </nav>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileDrawerOpen(false);
                onOpenSignIn();
              }}
              className="inline-flex items-center justify-center py-3 bg-surface border border-outline-variant text-deep-navy rounded-md text-sm font-medium cursor-pointer"
            >
              {learnerName ? learnerName.split(' ')[0] : 'Sign In'}
            </button>
            <a
              href="#featured-courses"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center py-3 bg-forest-green text-on-forest-green rounded-md text-sm font-medium"
            >
              Explore Courses
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
