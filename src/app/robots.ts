import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { absoluteUrl } from '@/lib/utils';

export default function robots(): MetadataRoute.Robots {
  // Keep personal land-record URLs out of crawler access. Account, login and
  // marketplace workflows are intentionally crawlable so search engines can
  // read their page-level noindex directives.
  const privatePaths = routing.locales.flatMap((l) => [
    `/${l}/record/`,
  ]);

  const disallow = ['/api/', '/auth/', ...privatePaths];

  return {
    rules: [
      // Keep the public answer-engine crawlers explicit while preserving the
      // same private-route protections as the default crawler group.
      {
        userAgent: ['PerplexityBot', 'Perplexity-User', 'OAI-SearchBot', 'GPTBot', 'ChatGPT-User', 'ClaudeBot', 'Googlebot', 'Mediapartners-Google', 'AdsBot-Google', 'Google-Extended', 'GoogleOther', 'Applebot-Extended', 'Amazonbot', 'FacebookBot', 'Bingbot'],
        allow: '/',
        disallow,
      },
      {
        userAgent: '*',
        allow: '/',
        disallow,
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: absoluteUrl('/'),
  };
}
