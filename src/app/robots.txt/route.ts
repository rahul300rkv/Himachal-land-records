import { routing } from '@/i18n/routing';
import { absoluteUrl } from '@/lib/utils';

export const dynamic = 'force-static';

export function GET() {
  const privatePaths = routing.locales.flatMap((l) => [
    `/${l}/dashboard`,
    `/${l}/dashboard/`,
    `/${l}/login`,
    `/${l}/login/`,
    `/${l}/record/`,
    `/${l}/marketplace/list`,
    `/${l}/marketplace/list/`,
  ]);

  const disallow = ['/api/', '/auth/', ...privatePaths];

  const groups = [
    ['Googlebot', 'GoogleOther', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot'],
    ['ChatGPT-User', 'Perplexity-User', 'Claude-User'],
    ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'FacebookBot'],
    ['*'],
  ];
  const rules = groups.map((agents) => [
    ...agents.map((agent) => `User-agent: ${agent}`),
    'Allow: /',
    ...disallow.map((path) => `Disallow: ${path}`),
    'Content-Signal: search=yes, ai-input=yes',
  ].join('\n'));

  return new Response([...rules, `Sitemap: ${absoluteUrl('/sitemap.xml')}`].join('\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
