'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ARTICLES, type Article } from '@/lib/bionutrisphere-data';
import { ResilientImage } from './ResilientImage';

interface ResourcesSectionProps {
  onOpenArticle: (article: Article) => void;
}

export function ResourcesSection({ onOpenArticle }: ResourcesSectionProps) {
  const leadArticle = ARTICLES[0];
  const secondaryArticles = ARTICLES.slice(1);

  return (
    <section
      id="resources"
      className="bg-surface border-b border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 flex flex-col gap-8 lg:gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
              Editorial &amp; Study Guides
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-semibold text-deep-navy">
              Insights for Curious Minds
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenArticle(leadArticle)}
            className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-forest-green hover:text-deep-navy transition-colors duration-200 self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            <span>Explore All Articles</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Editorial Asymmetric Layout: 1 Lead Article + 2 Stacked Articles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Lead Article */}
          <article className="lg:col-span-6 bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-video w-full overflow-hidden bg-sage-green relative">
              <ResilientImage
                src={leadArticle.imageUrl}
                alt={leadArticle.imageAlt}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col gap-4 flex-1 justify-between">
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-on-surface-variant">
                  <span className="font-label font-medium uppercase tracking-wider text-forest-green">
                    {leadArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-label tabular-nums">
                    {leadArticle.date} · {leadArticle.readTime}
                  </span>
                </div>
                <h3 className="font-headline text-xl sm:text-2xl font-semibold text-deep-navy leading-snug">
                  {leadArticle.title}
                </h3>
                <p className="font-body text-sm sm:text-base text-on-surface-variant text-pretty leading-relaxed">
                  {leadArticle.summary}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(leadArticle)}
                  className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-forest-green hover:text-deep-navy transition-colors duration-200 cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* 2 Secondary Articles */}
          <div className="lg:col-span-6 flex flex-col gap-5 lg:gap-6 justify-between">
            {secondaryArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => onOpenArticle(article)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenArticle(article);
                  }
                }}
                className="group bg-surface-container border border-outline-variant hover:border-deep-navy rounded-xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-1 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy"
              >
                <div className="sm:col-span-5">
                  <div className="aspect-video w-full overflow-hidden rounded-lg border border-outline-variant relative bg-sage-green">
                    <ResilientImage
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      sizes="(max-width: 1024px) 100vw, 25vw"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7 flex flex-col gap-1.5">
                  <span className="font-label text-xs font-medium uppercase tracking-wider text-forest-green">
                    {article.category}
                  </span>
                  <h3 className="font-headline text-base sm:text-lg font-medium text-deep-navy group-hover:text-forest-green transition-colors duration-200 leading-snug">
                    {article.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {article.summary}
                  </p>
                  <span className="font-label text-xs text-on-surface-variant tabular-nums pt-1">
                    {article.date} · {article.readTime}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
