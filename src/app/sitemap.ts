import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { absoluteUrl } from '@/lib/utils';
import { BLOG_GUIDES } from '@/lib/blog-guides';
import { LANDING_PAGES } from '@/lib/seo/landing-pages';

const EXCLUDED_LANDING_SLUGS = new Set([
  'himachal-bhunaksha-khasra-map',
  'documents-before-buying-land-himachal',
]);

// Public, indexable pages. (Record pages hold personal data and are deliberately excluded;
// thin overlapping landing pages stay accessible via links with noindex,follow.)
const PATHS = [
  '',
  '/search',
  '/check',
  '/converter',
  '/stamp-duty-calculator',
  '/circle-rate',
  '/map',
  '/districts/kangra',
  '/districts/kinnaur',
  '/districts/kullu',
  '/districts/lahaul-spiti',
  '/districts/mandi',
  '/districts/bilaspur',
  '/districts/chamba',
  '/districts/hamirpur',
  '/districts/shimla',
  '/districts/sirmaur',
  '/districts/solan',
  '/districts/una',
  '/tools',
  '/guides',
  '/glossary',
  '/blog',
  '/blog/7-documents-before-buying-land',
  ...BLOG_GUIDES.map(({ slug }) => `/blog/${slug}`),
  ...LANDING_PAGES
    .filter(({ slug }) => !EXCLUDED_LANDING_SLUGS.has(slug))
    .map(({ slug }) => `/land-records/${slug}`),
  '/about',
  '/contact',
  '/disclaimer',
  '/privacy',
  '/terms',
];
function lastModified(path: string): Date | undefined {
  const guide = BLOG_GUIDES.find(({ slug }) => path === `/blog/${slug}`);
  if (guide) return new Date(guide.updatedAt ?? guide.publishedAt);
  if (path === '/blog/7-documents-before-buying-land') return new Date('2026-11-15T09:00:00+05:30');
  if (path === '/districts/chamba' || path === '/districts/kullu' || path === '/districts/sirmaur') return new Date('2026-12-16T00:00:00+05:30');
  if (path.startsWith('/districts/')) return new Date('2026-12-15T00:00:00+05:30');
  // Do not claim that evergreen pages were modified on every build. Only
  // publish lastModified where the content registry has a real editorial date.
  return undefined;
}

function priority(path: string) {
  if (path === '') return 1;
  if (path === '/search' || path === '/blog' || path.startsWith('/land-records/')) return 0.85;
  if (path.startsWith('/blog/')) return 0.8;
  if (path === '/disclaimer' || path === '/privacy' || path === '/terms') return 0.3;
  if (path === '/contact') return 0.5;
  if (path.startsWith('/districts/')) return 0.65;
  return 0.7;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    routing.locales.map((locale) => {
      const modified = lastModified(path);
      return {
        url: absoluteUrl(`/${locale}${path}`),
        ...(modified ? { lastModified: modified } : {}),
        changeFrequency:
          path === ''
            ? ('daily' as const)
            : path === '/blog'
              ? ('weekly' as const)
              : ('monthly' as const),
        priority: priority(path),
        alternates: {
          languages: {
            ...Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(`/${l}${path}`)])),
            'x-default': absoluteUrl(`/${routing.defaultLocale}${path}`),
          },
        },
      };
    }),
  );
}
