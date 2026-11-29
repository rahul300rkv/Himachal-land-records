import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type PageIntroProps = {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

/** Shared page heading treatment for tool and workflow pages. */
export function PageIntro({
  title,
  description,
  eyebrow,
  className,
  titleClassName,
  descriptionClassName,
}: PageIntroProps) {
  return (
    <header className={cn('max-w-3xl', className)}>
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{eyebrow}</p>}
      <h1 className={cn('mt-3 text-4xl leading-tight sm:text-5xl', titleClassName)}>{title}</h1>
      {description && (
        <p className={cn('mt-4 text-lg leading-relaxed text-muted-foreground', descriptionClassName)}>
          {description}
        </p>
      )}
    </header>
  );
}
