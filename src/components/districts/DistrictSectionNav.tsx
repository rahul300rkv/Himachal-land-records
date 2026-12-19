'use client';

import { useEffect, useState } from 'react';

type Props = { locale: string };
type SectionLink = { id: string; label: string };

export function DistrictSectionNav({ locale }: Props) {
  const [sections, setSections] = useState<SectionLink[]>([]);
  const hindi = locale === 'hi';

  useEffect(() => {
    const article = document.querySelector('article[class*="-district-page"]');
    if (!article) return;
    const links = Array.from(article.querySelectorAll<HTMLHeadingElement>('h2[id]'))
      .map((heading) => ({ id: heading.id, label: heading.textContent?.trim() ?? '' }))
      .filter((item) => item.id && item.label);
    setSections(links);
  }, []);

  if (sections.length < 2) return null;

  return (
    <nav
      aria-label={hindi ? 'इस पृष्ठ के अनुभाग' : 'On this page'}
      className="sticky top-16 z-30 border-y border-[#e6e1d8] bg-white/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/85"
    >
      <div className="container max-w-7xl py-2">
        <div className="flex items-center gap-3">
          <span className="hidden shrink-0 text-xs font-semibold uppercase tracking-wide text-[#536675] sm:inline">
            {hindi ? 'इस पृष्ठ पर' : 'On this page'}
          </span>
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1 [scrollbar-width:thin]">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 rounded-full border border-[#dce3e2] bg-[#f8faf9] px-3 py-2 text-xs font-medium text-[#294b50] transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {section.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
