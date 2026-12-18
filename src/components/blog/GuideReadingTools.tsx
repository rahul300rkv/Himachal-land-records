'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, BookOpen, ListOrdered } from 'lucide-react';

type GuideSection = { id: string; title: string };

type Props = {
  sections: GuideSection[];
  quickAnswerLabel: string;
  navigationLabel: string;
  faqLabel: string;
  faqId?: string;
  sourcesLabel: string;
  progressLabel: string;
  backToTopLabel: string;
};

export function GuideReadingTools({
  sections,
  quickAnswerLabel,
  navigationLabel,
  faqLabel,
  faqId,
  sourcesLabel,
  progressLabel,
  backToTopLabel,
}: Props) {
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateReadingPosition = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = scrollableHeight > 0
        ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
        : 0;
      setProgress(nextProgress);
      setShowBackToTop(window.scrollY > window.innerHeight * 0.75);
    };

    updateReadingPosition();
    window.addEventListener('scroll', updateReadingPosition, { passive: true });
    window.addEventListener('resize', updateReadingPosition);
    return () => {
      window.removeEventListener('scroll', updateReadingPosition);
      window.removeEventListener('resize', updateReadingPosition);
    };
  }, []);

  return (
    <>
      <nav
        aria-label={navigationLabel}
        className="sticky top-20 z-30 -mx-2 mt-5 rounded-xl border border-border/80 bg-card/95 px-3 py-2 shadow-sm backdrop-blur-md sm:mx-0 sm:px-4"
      >
        <div
          className="mb-2 h-1 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label={progressLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div className="h-full rounded-full bg-primary transition-[width] duration-150" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 text-xs font-semibold [scrollbar-width:thin] sm:gap-3 sm:text-sm">
          <a href="#quick-answer" className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <BookOpen className="size-3.5" aria-hidden="true" />
            {quickAnswerLabel}
          </a>
          {sections.map((section, index) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="shrink-0 rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`${index + 1}. ${section.title}`}
              title={section.title}
            >
              {index + 1}
            </a>
          ))}
          {faqId && (
            <a href="#faq-section" className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <ListOrdered className="size-3.5" aria-hidden="true" />
              {faqLabel}
            </a>
          )}
          <a href="#official-sources" className="shrink-0 rounded-md px-2 py-1.5 text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            {sourcesLabel}
          </a>
        </div>
      </nav>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 right-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card/95 px-4 py-2 text-sm font-semibold text-foreground shadow-lg backdrop-blur-md transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:bottom-8"
          aria-label={backToTopLabel}
        >
          <ArrowUp className="size-4" aria-hidden="true" />
          <span>{backToTopLabel}</span>
        </button>
      )}
    </>
  );
}
