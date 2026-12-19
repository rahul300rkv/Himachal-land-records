import type { ReactNode } from 'react';
import './districts-sxo.css';

// District profiles contain pre-authored public information. Force static HTML
// generation so crawlers can read the page without executing client JavaScript.
export const dynamic = 'force-static';
export const revalidate = 86400;

export default function DistrictsLayout({ children }: { children: ReactNode }) {
  return children;
}
