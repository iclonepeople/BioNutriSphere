'use client';

import React, { useState, useSyncExternalStore } from 'react';
import { MotionConfig } from 'motion/react';
import {
  CERTIFICATE_RECORDS,
  type Article,
  type CertificateRecord,
  type Course,
  type DisciplineId,
  type Workshop,
} from '@/lib/bionutrisphere-data';
import { SiteHeader } from './SiteHeader';
import { HeroSection } from './HeroSection';
import { DisciplinesSection } from './DisciplinesSection';
import { CoursesSection } from './CoursesSection';
import { AboutSection } from './AboutSection';
import { LearningJourneySection } from './LearningJourneySection';
import { WorkshopsSection } from './WorkshopsSection';
import { CertificateVerificationSection } from './CertificateVerificationSection';
import { ResourcesSection } from './ResourcesSection';
import { FaqAndFooterSection } from './FaqAndFooterSection';
import {
  ArticleModal,
  ContactModal,
  CourseModal,
  PolicyModal,
  SignInModal,
  WorkshopModal,
} from './InteractiveModals';

interface StoredState {
  learnerName: string | null;
  learnerEmail: string | null;
  enrolledCourseIds: string[];
  completedCourseIds: string[];
  completedModulesByCourse: Record<string, number[]>;
  registeredWorkshopIds: string[];
  earnedCertificates: CertificateRecord[];
}

const STORAGE_KEY = 'bionutrisphere_learner_state_v1';

const DEFAULT_STATE: StoredState = {
  learnerName: null,
  learnerEmail: null,
  enrolledCourseIds: [],
  completedCourseIds: [],
  completedModulesByCourse: {},
  registeredWorkshopIds: [],
  earnedCertificates: [],
};

let cachedRaw: string | null = null;
let cachedParsed: StoredState = DEFAULT_STATE;
const listeners = new Set<() => void>();

function subscribeLearnerStore(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getLearnerSnapshot(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = DEFAULT_STATE;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    cachedParsed = { ...DEFAULT_STATE, ...parsed };
    return cachedParsed;
  } catch {
    return DEFAULT_STATE;
  }
}

function getLearnerServerSnapshot(): StoredState {
  return DEFAULT_STATE;
}

function updateLearnerStore(updater: (prev: StoredState) => StoredState) {
  const next = updater(getLearnerSnapshot());
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    cachedParsed = next;
  }
  listeners.forEach((l) => l());
}

export function BioNutriSphereApp() {
  const state = useSyncExternalStore(
    subscribeLearnerStore,
    getLearnerSnapshot,
    getLearnerServerSnapshot
  );

  const [selectedDiscipline, setSelectedDiscipline] = useState<
    DisciplineId | 'all'
  >('all');
  const [showAllCourses, setShowAllCourses] = useState(false);

  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [activeWorkshop, setActiveWorkshop] = useState<Workshop | null>(null);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [policyKey, setPolicyKey] = useState<string | null>(null);

  const handleEnroll = (courseId: string) => {
    updateLearnerStore((prev) => ({
      ...prev,
      enrolledCourseIds: prev.enrolledCourseIds.includes(courseId)
        ? prev.enrolledCourseIds
        : [...prev.enrolledCourseIds, courseId],
    }));
  };

  const handleToggleModule = (courseId: string, moduleIdx: number) => {
    updateLearnerStore((prev) => {
      const current = prev.completedModulesByCourse[courseId] ?? [];
      const updated = current.includes(moduleIdx)
        ? current.filter((i) => i !== moduleIdx)
        : [...current, moduleIdx];
      return {
        ...prev,
        completedModulesByCourse: {
          ...prev.completedModulesByCourse,
          [courseId]: updated,
        },
      };
    });
  };

  const handleCompleteCourseQuiz = (course: Course, scoreLabel: string) => {
    updateLearnerStore((prev) => {
      const codePrefix = course.id.split('-')[0].toUpperCase();
      const existing = prev.earnedCertificates.find((c) =>
        c.id.includes(`BNS-2026-${codePrefix}-USER`)
      );
      const newCert: CertificateRecord = existing ?? {
        id: `BNS-2026-${codePrefix}-USER`,
        recipientName: prev.learnerName ?? 'Registered Learner',
        courseTitle: course.title,
        completionDate: '16 December 2026',
        discipline: course.disciplineLabel,
        status: 'Valid',
        assessmentScore: scoreLabel,
      };
      return {
        ...prev,
        enrolledCourseIds: prev.enrolledCourseIds.includes(course.id)
          ? prev.enrolledCourseIds
          : [...prev.enrolledCourseIds, course.id],
        completedCourseIds: prev.completedCourseIds.includes(course.id)
          ? prev.completedCourseIds
          : [...prev.completedCourseIds, course.id],
        earnedCertificates: existing
          ? prev.earnedCertificates
          : [...prev.earnedCertificates, newCert],
      };
    });
  };

  const handleConfirmWorkshop = (workshopId: string) => {
    updateLearnerStore((prev) => ({
      ...prev,
      registeredWorkshopIds: prev.registeredWorkshopIds.includes(workshopId)
        ? prev.registeredWorkshopIds
        : [...prev.registeredWorkshopIds, workshopId],
    }));
  };

  const handleSignIn = (name: string, email: string) => {
    updateLearnerStore((prev) => ({
      ...prev,
      learnerName: name,
      learnerEmail: email,
      earnedCertificates: prev.earnedCertificates.map((c) => ({
        ...c,
        recipientName: name,
      })),
    }));
  };

  const handleSignOut = () => {
    updateLearnerStore((prev) => ({
      ...prev,
      learnerName: null,
      learnerEmail: null,
    }));
  };

  const allCertificates = [
    ...state.earnedCertificates,
    ...CERTIFICATE_RECORDS,
  ];

  const activeCourseEarnedCertId = activeCourse
    ? state.earnedCertificates.find((c) =>
        c.id.includes(`BNS-2026-${activeCourse.id.split('-')[0].toUpperCase()}-USER`)
      )?.id ?? null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <SiteHeader
          learnerName={state.learnerName}
          enrolledCount={state.enrolledCourseIds.length}
          onOpenSignIn={() => setSignInOpen(true)}
        />

        <main id="top" className="flex-1">
          <HeroSection />

          <DisciplinesSection
            selectedDiscipline={selectedDiscipline}
            onSelectDiscipline={(id) => setSelectedDiscipline(id)}
          />

          <CoursesSection
            selectedDiscipline={selectedDiscipline}
            showAllCourses={showAllCourses}
            enrolledCourseIds={state.enrolledCourseIds}
            completedCourseIds={state.completedCourseIds}
            onSelectDiscipline={setSelectedDiscipline}
            onToggleShowAll={() => setShowAllCourses((prev) => !prev)}
            onOpenCourse={(course) => setActiveCourse(course)}
          />

          <AboutSection />

          <LearningJourneySection />

          <WorkshopsSection
            registeredWorkshopIds={state.registeredWorkshopIds}
            onRegisterWorkshop={(ws) => setActiveWorkshop(ws)}
          />

          <CertificateVerificationSection records={allCertificates} />

          <ResourcesSection onOpenArticle={(art) => setActiveArticle(art)} />

          <FaqAndFooterSection
            onSelectDiscipline={(id) => setSelectedDiscipline(id)}
            onOpenContact={() => setContactOpen(true)}
            onOpenSignIn={() => setSignInOpen(true)}
            onOpenPolicy={(key) => setPolicyKey(key)}
          />
        </main>

        <CourseModal
          key={activeCourse?.id ?? 'no-course'}
          course={activeCourse}
          isEnrolled={
            activeCourse
              ? state.enrolledCourseIds.includes(activeCourse.id)
              : false
          }
          isCompleted={
            activeCourse
              ? state.completedCourseIds.includes(activeCourse.id)
              : false
          }
          completedModuleIndices={
            activeCourse
              ? state.completedModulesByCourse[activeCourse.id] ?? []
              : []
          }
          earnedCertId={activeCourseEarnedCertId}
          onClose={() => setActiveCourse(null)}
          onEnroll={handleEnroll}
          onToggleModule={handleToggleModule}
          onCompleteCourseQuiz={handleCompleteCourseQuiz}
          onJumpToVerify={() => {
            setActiveCourse(null);
            const el = document.getElementById('verify-certificate');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />

        <WorkshopModal
          key={activeWorkshop?.id ?? 'no-workshop'}
          workshop={activeWorkshop}
          isRegistered={
            activeWorkshop
              ? state.registeredWorkshopIds.includes(activeWorkshop.id)
              : false
          }
          defaultName={state.learnerName ?? ''}
          defaultEmail={state.learnerEmail ?? ''}
          onClose={() => setActiveWorkshop(null)}
          onConfirmRegistration={handleConfirmWorkshop}
        />

        <ArticleModal
          key={activeArticle?.id ?? 'no-article'}
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
          onSelectArticle={(art) => setActiveArticle(art)}
        />

        <SignInModal
          isOpen={signInOpen}
          learnerName={state.learnerName}
          learnerEmail={state.learnerEmail}
          enrolledCourseIds={state.enrolledCourseIds}
          completedCourseIds={state.completedCourseIds}
          onClose={() => setSignInOpen(false)}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
          onOpenCourse={(course) => setActiveCourse(course)}
        />

        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
        />

        <PolicyModal
          policyKey={policyKey}
          onClose={() => setPolicyKey(null)}
        />
      </div>
    </MotionConfig>
  );
}
