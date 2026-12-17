'use client';

import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, Printer } from 'lucide-react';
import type { CertificateRecord } from '@/lib/bionutrisphere-data';

interface CertificateVerificationSectionProps {
  records: CertificateRecord[];
}

export function CertificateVerificationSection({
  records,
}: CertificateVerificationSectionProps) {
  const defaultRecord = records[0];
  const [inputValue, setInputValue] = useState(defaultRecord.id);
  const [lookupResult, setLookupResult] = useState<{
    found: boolean;
    queriedId: string;
    record: CertificateRecord | null;
  }>({
    found: true,
    queriedId: defaultRecord.id,
    record: defaultRecord,
  });

  const handleVerify = (idToVerify?: string) => {
    const cleanId = (idToVerify ?? inputValue).trim().toUpperCase();
    if (!cleanId) {
      setLookupResult({ found: false, queriedId: '', record: null });
      return;
    }
    const matched =
      records.find((r) => r.id.toUpperCase() === cleanId) ?? null;
    setLookupResult({
      found: Boolean(matched),
      queriedId: cleanId,
      record: matched,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleVerify();
  };

  const previewRecord = lookupResult.record ?? defaultRecord;

  return (
    <section
      id="verify-certificate"
      className="bg-sage-green border-b border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Verification Form */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
            Credential Transparency
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-semibold text-deep-navy">
            Learning Achievements You Can Verify
          </h2>
          <p className="font-body text-sm sm:text-base leading-relaxed text-on-sage-green text-pretty">
            Every BioNutriSphere course completion certificate carries a unique
            Certificate ID. Enter an ID below to confirm issuance and completion
            records.
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-surface-container border border-outline-variant rounded-xl p-5 sm:p-6 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="cert-id-input"
                className="font-label text-xs sm:text-sm font-medium text-deep-navy"
              >
                Certificate ID
              </label>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <input
                  id="cert-id-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="e.g., BNS-2026-FSQM-0104"
                  className="flex-1 px-4 py-3 bg-surface-container text-on-surface placeholder:text-on-surface-variant/60 border border-outline-variant rounded-md focus:border-deep-navy focus:ring-2 focus:ring-deep-navy/20 focus:outline-none transition-colors duration-200 tabular-nums text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 bg-forest-green text-on-forest-green rounded-md border border-forest-green hover:bg-deep-navy hover:border-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy transition-colors duration-200 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Verify Certificate
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-xs sm:text-sm text-on-surface-variant">
                <span>Try sample IDs:</span>
                {records.slice(0, 3).map((rec, idx) => (
                  <React.Fragment key={rec.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setInputValue(rec.id);
                        handleVerify(rec.id);
                      }}
                      className="font-medium text-deep-navy hover:text-forest-green underline underline-offset-2 tabular-nums cursor-pointer"
                    >
                      {rec.id}
                    </button>
                    {idx < 2 && <span aria-hidden="true">·</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {lookupResult.found && lookupResult.record ? (
              <div
                role="status"
                aria-live="polite"
                className="p-4 rounded-lg bg-secondary-tint border border-forest-green/30 flex items-start gap-2.5"
              >
                <ShieldCheck
                  className="w-5 h-5 text-forest-green shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-sm font-medium text-deep-navy">
                    Verification Result — Valid
                  </span>
                  <span className="font-body text-xs sm:text-sm text-on-surface-variant">
                    Issued to{' '}
                    <strong className="font-medium text-deep-navy">
                      {lookupResult.record.recipientName}
                    </strong>{' '}
                    for {lookupResult.record.courseTitle} (
                    {lookupResult.record.completionDate}).
                  </span>
                </div>
              </div>
            ) : (
              <div
                role="status"
                aria-live="polite"
                className="p-4 rounded-lg bg-error-container border border-error/30 flex items-start gap-2.5"
              >
                <AlertCircle
                  className="w-5 h-5 text-error shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-sm font-medium text-on-error-container">
                    Certificate Not Found
                  </span>
                  <span className="font-body text-xs sm:text-sm text-on-error-container">
                    No matching record was found for{' '}
                    {lookupResult.queriedId || 'an empty ID'}. Try sample ID{' '}
                    <span className="tabular-nums font-medium">
                      {defaultRecord.id}
                    </span>
                    .
                  </span>
                </div>
              </div>
            )}
          </form>

          <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            Note: Certificates are issued solely by BioNutriSphere for eligible
            course completion. They do not imply government recognition,
            university accreditation, or professional licensing.
          </p>
        </div>

        {/* Right: Sample Certificate Preview */}
        <div className="lg:col-span-6">
          <div className="bg-surface-container border border-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-outline-variant pb-4 gap-3">
              <span className="font-headline text-lg font-semibold text-deep-navy">
                BioNutriSphere
              </span>
              <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
                Sample Certificate
              </span>
            </div>

            <div className="flex flex-col gap-2 py-2 sm:py-3">
              <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
                Certificate of Course Completion
              </span>
              <p className="font-headline text-2xl sm:text-[28px] sm:leading-[36px] font-semibold text-deep-navy">
                {previewRecord.recipientName}
              </p>
              <p className="font-body text-sm text-on-surface-variant text-balance">
                has successfully completed the structured learning modules and
                assessment for
              </p>
              <p className="font-headline text-lg sm:text-xl font-semibold text-deep-navy leading-snug pt-1">
                {previewRecord.courseTitle}
              </p>
            </div>

            <div className="pt-4 border-t border-outline-variant grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-xs text-on-surface-variant">
                  Completion Date
                </span>
                <span className="font-label text-sm font-medium text-deep-navy tabular-nums">
                  {previewRecord.completionDate}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-xs text-on-surface-variant">
                  Certificate ID
                </span>
                <span className="font-label text-sm font-medium text-deep-navy tabular-nums">
                  {previewRecord.id}
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3 text-xs text-on-surface-variant">
              <span>Assessment: {previewRecord.assessmentScore}</span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 font-label font-medium text-forest-green hover:text-deep-navy transition-colors duration-200 cursor-pointer print:hidden"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print Preview</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
