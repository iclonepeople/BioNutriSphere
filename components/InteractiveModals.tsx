'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Clock,
  BarChart2,
  Monitor,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Video,
  Award,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import {
  ARTICLES,
  COURSES,
  POLICY_DOCUMENTS,
  type Article,
  type Course,
  type Workshop,
} from '@/lib/bionutrisphere-data';
import { ResilientImage } from './ResilientImage';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

function ModalShell({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalShellProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-deep-navy/50 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full ${maxWidthClass} max-h-[88vh] bg-surface-container border border-outline-variant rounded-xl shadow-lg flex flex-col overflow-hidden`}
          >
            <div className="px-5 sm:px-6 py-4 border-b border-outline-variant flex items-start justify-between gap-4 bg-surface-container">
              <div className="flex flex-col gap-0.5 min-w-0">
                {subtitle && (
                  <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
                    {subtitle}
                  </span>
                )}
                <h3 className="font-headline text-lg sm:text-xl font-semibold text-deep-navy leading-snug">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={onClose}
                className="w-9 h-9 rounded-md border border-outline-variant bg-surface text-deep-navy hover:bg-sage-green/60 flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-5 sm:p-6 overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 1. Course Syllabus, Enrollment & Assessment Modal */
interface CourseModalProps {
  course: Course | null;
  isEnrolled: boolean;
  isCompleted: boolean;
  completedModuleIndices: number[];
  earnedCertId: string | null;
  onClose: () => void;
  onEnroll: (courseId: string) => void;
  onToggleModule: (courseId: string, moduleIdx: number) => void;
  onCompleteCourseQuiz: (course: Course, scoreLabel: string) => void;
  onJumpToVerify: (certId: string) => void;
}

export function CourseModal({
  course,
  isEnrolled,
  isCompleted,
  completedModuleIndices,
  earnedCertId,
  onClose,
  onEnroll,
  onToggleModule,
  onCompleteCourseQuiz,
  onJumpToVerify,
}: CourseModalProps) {
  const [activeTab, setActiveTab] = useState<'syllabus' | 'assessment'>(
    'syllabus'
  );
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  if (!course) return null;

  const totalQuestions = course.quiz.length;
  const correctCount = course.quiz.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const allAnswered = Object.keys(answers).length === totalQuestions;
  const passed = quizSubmitted && correctCount === totalQuestions;

  const handleSubmitQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    setQuizSubmitted(true);
    if (correctCount === totalQuestions) {
      if (!isEnrolled) onEnroll(course.id);
      onCompleteCourseQuiz(course, '100% (Verified Self-Check)');
    }
  };

  return (
    <ModalShell
      isOpen={Boolean(course)}
      onClose={onClose}
      title={course.title}
      subtitle={`${course.disciplineLabel} · Sample Course`}
      maxWidthClass="max-w-3xl"
    >
      <div className="flex flex-col gap-5">
        <div className="aspect-video w-full overflow-hidden rounded-lg border border-outline-variant relative bg-sage-green">
          <ResilientImage
            src={course.imageUrl}
            alt={course.imageAlt}
            sizes="(max-width: 768px) 100vw, 720px"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-on-surface-variant pb-4 border-b border-outline-variant">
          <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
            <Clock className="w-4 h-4" aria-hidden="true" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <BarChart2 className="w-4 h-4" aria-hidden="true" />
            {course.level}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Monitor className="w-4 h-4" aria-hidden="true" />
            {course.format}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-forest-green">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Certificate Eligible
          </span>
        </div>

        {/* Mode Switch Tabs */}
        <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('syllabus')}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
              activeTab === 'syllabus'
                ? 'bg-deep-navy text-on-deep-navy'
                : 'bg-surface text-on-surface-variant border border-outline-variant hover:text-deep-navy'
            }`}
          >
            Syllabus &amp; Outcomes
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('assessment')}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
              activeTab === 'assessment'
                ? 'bg-deep-navy text-on-deep-navy'
                : 'bg-surface text-on-surface-variant border border-outline-variant hover:text-deep-navy'
            }`}
          >
            Module Assessment ({totalQuestions} Q)
          </button>
        </div>

        {activeTab === 'syllabus' ? (
          <div className="flex flex-col gap-5">
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {course.summary}
            </p>

            <div className="bg-surface border border-outline-variant rounded-lg p-4 flex flex-col gap-2">
              <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
                Prerequisites &amp; Outcomes
              </span>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant">
                <strong className="font-medium text-deep-navy">
                  Prerequisites:
                </strong>{' '}
                {course.prerequisites}
              </p>
              <ul className="flex flex-col gap-1.5 pt-1 font-body text-xs sm:text-sm text-on-surface-variant">
                {course.outcomes.map((outcome, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-forest-green shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-headline text-base font-semibold text-deep-navy">
                  Curriculum Modules
                </h4>
                {isEnrolled && (
                  <span className="font-label text-xs text-forest-green tabular-nums">
                    {completedModuleIndices.length} / {course.modules.length}{' '}
                    completed
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-3">
                {course.modules.map((mod, idx) => {
                  const checked = completedModuleIndices.includes(idx);
                  return (
                    <div
                      key={mod.week}
                      className="border border-outline-variant rounded-lg p-4 bg-surface-container flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5">
                          <span className="font-label text-xs font-medium text-forest-green tabular-nums">
                            {mod.week}
                          </span>
                          <span className="font-headline text-sm sm:text-base font-medium text-deep-navy">
                            {mod.title}
                          </span>
                        </div>
                        {isEnrolled && (
                          <button
                            type="button"
                            onClick={() => onToggleModule(course.id, idx)}
                            className={`px-3 py-1 rounded text-xs font-medium border transition-colors cursor-pointer shrink-0 ${
                              checked
                                ? 'bg-secondary-tint border-forest-green text-forest-green'
                                : 'bg-surface border-outline-variant text-on-surface-variant hover:text-deep-navy'
                            }`}
                          >
                            {checked ? 'Completed' : 'Mark Done'}
                          </button>
                        )}
                      </div>
                      <ul className="flex flex-col gap-1 font-body text-xs sm:text-sm text-on-surface-variant pl-1">
                        {mod.topics.map((topic) => (
                          <li key={topic}>· {topic}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-outline-variant">
              {!isEnrolled ? (
                <button
                  type="button"
                  onClick={() => onEnroll(course.id)}
                  className="px-6 py-3 bg-forest-green text-on-forest-green rounded-md hover:bg-deep-navy transition-colors duration-200 text-sm font-medium cursor-pointer"
                >
                  Enroll in Sample Course
                </button>
              ) : (
                <span className="inline-flex items-center gap-2 text-sm font-medium text-forest-green">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Enrolled in this sample course
                </span>
              )}
              <button
                type="button"
                onClick={() => setActiveTab('assessment')}
                className="px-5 py-3 bg-surface border border-outline-variant text-deep-navy hover:border-deep-navy rounded-md text-sm font-medium transition-colors duration-200 cursor-pointer"
              >
                Open Module Assessment
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitQuiz} className="flex flex-col gap-5">
            <p className="font-body text-sm text-on-surface-variant">
              Complete this short concept check to verify module understanding
              and generate a verifiable sample completion Certificate ID.
            </p>

            {course.quiz.map((q, qIdx) => (
              <fieldset
                key={qIdx}
                className="border border-outline-variant rounded-lg p-4 bg-surface flex flex-col gap-3"
              >
                <legend className="font-headline text-sm sm:text-base font-medium text-deep-navy px-1">
                  {qIdx + 1}. {q.question}
                </legend>
                <div className="flex flex-col gap-2">
                  {q.options.map((opt, oIdx) => {
                    const selected = answers[qIdx] === oIdx;
                    return (
                      <label
                        key={oIdx}
                        className={`flex items-start gap-2.5 p-3 rounded-md border text-xs sm:text-sm cursor-pointer transition-colors ${
                          selected
                            ? 'bg-surface-container border-deep-navy text-deep-navy'
                            : 'bg-surface-container border-outline-variant text-on-surface-variant hover:border-deep-navy/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`quiz-${course.id}-${qIdx}`}
                          checked={selected}
                          onChange={() => {
                            setQuizSubmitted(false);
                            setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                          }}
                          className="mt-0.5 accent-forest-green"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p
                    className={`text-xs sm:text-sm pt-1 font-body ${
                      answers[qIdx] === q.correctIndex
                        ? 'text-forest-green'
                        : 'text-error'
                    }`}
                  >
                    {answers[qIdx] === q.correctIndex
                      ? `Correct: ${q.explanation}`
                      : `Review note: ${q.explanation}`}
                  </p>
                )}
              </fieldset>
            ))}

            {(passed || isCompleted) && earnedCertId && (
              <div className="p-4 rounded-lg bg-secondary-tint border border-forest-green/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Award
                    className="w-5 h-5 text-forest-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-sm font-medium text-deep-navy">
                      Assessment Passed — Certificate Issued
                    </span>
                    <span className="font-body text-xs sm:text-sm text-on-surface-variant tabular-nums">
                      Certificate ID: <strong>{earnedCertId}</strong>
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToVerify(earnedCertId)}
                  className="px-4 py-2 bg-forest-green text-on-forest-green rounded-md text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  Verify Certificate
                </button>
              </div>
            )}

            {quizSubmitted && !passed && (
              <div className="p-3.5 rounded-lg bg-error-container border border-error/30 flex items-center gap-2 text-xs sm:text-sm text-on-error-container">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Score: {correctCount}/{totalQuestions}. Review the notes above
                  and update your answers to pass.
                </span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-outline-variant">
              <button
                type="submit"
                disabled={!allAnswered}
                className="px-6 py-2.5 bg-forest-green text-on-forest-green rounded-md hover:bg-deep-navy disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium cursor-pointer"
              >
                Submit Assessment
              </button>
            </div>
          </form>
        )}
      </div>
    </ModalShell>
  );
}

/* 2. Workshop Registration Modal */
interface WorkshopModalProps {
  workshop: Workshop | null;
  isRegistered: boolean;
  defaultName: string;
  defaultEmail: string;
  onClose: () => void;
  onConfirmRegistration: (workshopId: string) => void;
}

export function WorkshopModal({
  workshop,
  isRegistered,
  defaultName,
  defaultEmail,
  onClose,
  onConfirmRegistration,
}: WorkshopModalProps) {
  const [fullName, setFullName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [affiliation, setAffiliation] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!workshop) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@')) {
      setErrorMsg('Please enter your full name and a valid email address.');
      return;
    }
    setErrorMsg('');
    onConfirmRegistration(workshop.id);
  };

  return (
    <ModalShell
      isOpen={Boolean(workshop)}
      onClose={onClose}
      title={workshop.title}
      subtitle={`${workshop.tag} · ${workshop.status}`}
    >
      <div className="flex flex-col gap-5">
        <div className="bg-surface border border-outline-variant rounded-lg p-4 flex flex-col gap-2 text-xs sm:text-sm text-on-surface-variant">
          <div className="flex items-center gap-2 font-medium text-deep-navy tabular-nums">
            <Calendar className="w-4 h-4 text-forest-green" aria-hidden="true" />
            <span>{workshop.dateRange}</span>
          </div>
          <div className="flex items-center gap-2">
            <Video className="w-4 h-4 text-forest-green" aria-hidden="true" />
            <span>{workshop.instructor}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-headline text-sm font-semibold text-deep-navy">
            Session Agenda
          </h4>
          <ul className="flex flex-col gap-1.5 font-body text-xs sm:text-sm text-on-surface-variant">
            {workshop.agenda.map((item) => (
              <li key={item} className="tabular-nums">
                · {item}
              </li>
            ))}
          </ul>
        </div>

        {isRegistered ? (
          <div className="p-4 rounded-lg bg-secondary-tint border border-forest-green/30 flex items-start gap-2.5">
            <CheckCircle2
              className="w-5 h-5 text-forest-green shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <span className="font-label text-sm font-medium text-deep-navy">
                Registration Confirmed
              </span>
              <span className="font-body text-xs sm:text-sm text-on-surface-variant tabular-nums">
                Reference ID: BNS-WS-2026-841 · Session joining details are
                reserved for your email.
              </span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2 border-t border-outline-variant">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs sm:text-sm">
                <span className="font-medium text-deep-navy">Full Name</span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Ananya Sharma"
                  className="px-3.5 py-2.5 rounded-md border border-outline-variant focus:border-deep-navy focus:outline-none text-sm"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs sm:text-sm">
                <span className="font-medium text-deep-navy">Email Address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  className="px-3.5 py-2.5 rounded-md border border-outline-variant focus:border-deep-navy focus:outline-none text-sm"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1 text-xs sm:text-sm">
              <span className="font-medium text-deep-navy">
                Institution or Role (Optional)
              </span>
              <input
                type="text"
                value={affiliation}
                onChange={(e) => setAffiliation(e.target.value)}
                placeholder="e.g., M.Sc. Food Technology Student"
                className="px-3.5 py-2.5 rounded-md border border-outline-variant focus:border-deep-navy focus:outline-none text-sm"
              />
            </label>
            {errorMsg && (
              <p className="text-xs text-error font-medium">{errorMsg}</p>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-forest-green text-on-forest-green rounded-md hover:bg-deep-navy transition-colors text-sm font-medium cursor-pointer"
            >
              Confirm Free Sample Registration
            </button>
          </form>
        )}
      </div>
    </ModalShell>
  );
}

/* 3. Article Reader Modal */
interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
}

export function ArticleModal({
  article,
  onClose,
  onSelectArticle,
}: ArticleModalProps) {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  if (!article) return null;

  return (
    <ModalShell
      isOpen={Boolean(article)}
      onClose={onClose}
      title={article.title}
      subtitle={`${article.category} · ${article.date} · ${article.readTime}`}
      maxWidthClass="max-w-3xl"
    >
      <div className="flex flex-col gap-5">
        <div className="aspect-video w-full overflow-hidden rounded-lg border border-outline-variant relative bg-sage-green">
          <ResilientImage
            src={article.imageUrl}
            alt={article.imageAlt}
            sizes="(max-width: 768px) 100vw, 720px"
          />
        </div>

        <p className="font-body text-sm sm:text-base text-deep-navy font-medium leading-relaxed">
          {article.summary}
        </p>

        <div className="flex flex-col gap-4">
          {article.sections.map((section) => (
            <div key={section.heading} className="flex flex-col gap-1.5">
              <h4 className="font-headline text-base sm:text-lg font-semibold text-deep-navy">
                {section.heading}
              </h4>
              <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        {article.checklist && (
          <div className="bg-surface border border-outline-variant rounded-lg p-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
                Interactive Lab Checklist
              </span>
              <span className="font-label text-xs text-on-surface-variant tabular-nums">
                {Object.values(checkedItems).filter(Boolean).length} /{' '}
                {article.checklist.length} checked
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {article.checklist.map((item, idx) => (
                <label
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-on-surface-variant cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(checkedItems[idx])}
                    onChange={() =>
                      setCheckedItems((prev) => ({
                        ...prev,
                        [idx]: !prev[idx],
                      }))
                    }
                    className="mt-0.5 accent-forest-green"
                  />
                  <span
                    className={
                      checkedItems[idx] ? 'line-through opacity-70' : ''
                    }
                  >
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
          <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
            More Study Guides
          </span>
          <div className="flex flex-wrap gap-2">
            {ARTICLES.filter((a) => a.id !== article.id).map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => {
                  setCheckedItems({});
                  onSelectArticle(other);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-outline-variant bg-surface hover:border-deep-navy text-xs sm:text-sm text-deep-navy font-medium cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-forest-green" aria-hidden="true" />
                <span>{other.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

/* 4. Sign In / Learner Portal Modal */
interface SignInModalProps {
  isOpen: boolean;
  learnerName: string | null;
  learnerEmail: string | null;
  enrolledCourseIds: string[];
  completedCourseIds: string[];
  onClose: () => void;
  onSignIn: (name: string, email: string) => void;
  onSignOut: () => void;
  onOpenCourse: (course: Course) => void;
}

export function SignInModal({
  isOpen,
  learnerName,
  learnerEmail,
  enrolledCourseIds,
  completedCourseIds,
  onClose,
  onSignIn,
  onSignOut,
  onOpenCourse,
}: SignInModalProps) {
  const [nameInput, setNameInput] = useState(learnerName ?? '');
  const [emailInput, setEmailInput] = useState(learnerEmail ?? '');
  const [err, setErr] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.includes('@')) {
      setErr('Enter your full name and a valid email address.');
      return;
    }
    setErr('');
    onSignIn(nameInput.trim(), emailInput.trim());
  };

  const enrolledCourses = COURSES.filter((c) =>
    enrolledCourseIds.includes(c.id)
  );

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={learnerName ? 'Learner Workspace' : 'Student Sign In'}
      subtitle="BioNutriSphere Learning Portal"
    >
      <div className="flex flex-col gap-5">
        {learnerName ? (
          <>
            <div className="p-4 rounded-lg bg-surface border border-outline-variant flex items-center justify-between gap-4">
              <div>
                <p className="font-headline text-base font-semibold text-deep-navy">
                  {learnerName}
                </p>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant">
                  {learnerEmail}
                </p>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="px-3.5 py-2 rounded-md border border-outline-variant text-xs font-medium text-deep-navy hover:bg-surface-container cursor-pointer"
              >
                Sign Out
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              <h4 className="font-headline text-sm font-semibold text-deep-navy">
                Enrolled Courses ({enrolledCourses.length})
              </h4>
              {enrolledCourses.length === 0 ? (
                <p className="font-body text-sm text-on-surface-variant">
                  You have not enrolled in any sample courses yet. Open any
                  course card to explore modules and assessments.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {enrolledCourses.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCourse(course);
                      }}
                      className="p-3.5 rounded-lg border border-outline-variant bg-surface hover:border-deep-navy flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div>
                        <p className="font-headline text-sm font-medium text-deep-navy">
                          {course.title}
                        </p>
                        <p className="font-body text-xs text-on-surface-variant">
                          {course.disciplineLabel} ·{' '}
                          {completedCourseIds.includes(course.id)
                            ? 'Completed'
                            : 'In Progress'}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-forest-green shrink-0">
                        Open
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <p className="font-body text-sm text-on-surface-variant">
              Sign in locally to save your course module progress, workshop
              registrations, and personalized sample completion certificates.
            </p>
            <label className="flex flex-col gap-1 text-xs sm:text-sm">
              <span className="font-medium text-deep-navy">Full Name</span>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g., Ananya Sharma"
                className="px-3.5 py-2.5 rounded-md border border-outline-variant focus:border-deep-navy focus:outline-none text-sm"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs sm:text-sm">
              <span className="font-medium text-deep-navy">Email Address</span>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="student@university.edu"
                className="px-3.5 py-2.5 rounded-md border border-outline-variant focus:border-deep-navy focus:outline-none text-sm"
              />
            </label>
            {err && <p className="text-xs text-error font-medium">{err}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-forest-green text-on-forest-green rounded-md hover:bg-deep-navy transition-colors text-sm font-medium cursor-pointer"
            >
              Continue to Learner Workspace
            </button>
          </form>
        )}
      </div>
    </ModalShell>
  );
}

/* 5. Official Contact Modal */
interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Course Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Please complete your name, valid email, and inquiry message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={() => {
        setSubmitted(false);
        onClose();
      }}
      title="Official Contact Form"
      subtitle="BioNutriSphere Student Support"
    >
      {submitted ? (
        <div className="p-5 rounded-lg bg-secondary-tint border border-forest-green/30 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-forest-green font-medium text-sm">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span>Inquiry Received</span>
          </div>
          <p className="font-body text-sm text-on-surface-variant">
            Thank you, {name}. Your message regarding{' '}
            <strong className="text-deep-navy">{topic}</strong> has been logged
            for the BioNutriSphere academic coordination team.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage('');
              onClose();
            }}
            className="self-start px-4 py-2 bg-forest-green text-on-forest-green rounded-md text-xs sm:text-sm font-medium cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-xs sm:text-sm">
              <span className="font-medium text-deep-navy">Full Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="px-3.5 py-2.5 rounded-md border border-outline-variant focus:border-deep-navy focus:outline-none text-sm"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs sm:text-sm">
              <span className="font-medium text-deep-navy">Email Address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="px-3.5 py-2.5 rounded-md border border-outline-variant focus:border-deep-navy focus:outline-none text-sm"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1 text-xs sm:text-sm">
            <span className="font-medium text-deep-navy">Topic</span>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface-container focus:border-deep-navy focus:outline-none text-sm"
            >
              <option>Course Inquiry</option>
              <option>Workshop Question</option>
              <option>Certificate Support</option>
              <option>Academic Collaboration</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs sm:text-sm">
            <span className="font-medium text-deep-navy">Message</span>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your question about courses, workshops, or certificates..."
              className="px-3.5 py-2.5 rounded-md border border-outline-variant focus:border-deep-navy focus:outline-none text-sm"
            />
          </label>
          {error && <p className="text-xs text-error font-medium">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 bg-forest-green text-on-forest-green rounded-md hover:bg-deep-navy transition-colors text-sm font-medium cursor-pointer"
          >
            Send Inquiry
          </button>
        </form>
      )}
    </ModalShell>
  );
}

/* 6. Policy Viewer Modal */
interface PolicyModalProps {
  policyKey: string | null;
  onClose: () => void;
}

export function PolicyModal({ policyKey, onClose }: PolicyModalProps) {
  const policy = policyKey ? POLICY_DOCUMENTS[policyKey] : null;
  if (!policy) return null;

  return (
    <ModalShell
      isOpen={Boolean(policy)}
      onClose={onClose}
      title={policy.title}
      subtitle={policy.updatedAt}
    >
      <div className="flex flex-col gap-4">
        {policy.sections.map((section) => (
          <div key={section.heading} className="flex flex-col gap-1.5">
            <h4 className="font-headline text-base font-semibold text-deep-navy">
              {section.heading}
            </h4>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              {section.body}
            </p>
          </div>
        ))}
      </div>
    </ModalShell>
  );
}
