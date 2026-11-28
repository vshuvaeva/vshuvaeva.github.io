// Карта сайта для Яндекса и Google: список всех страниц с датами обновления.
import { posts, allRubrics, config } from '../lib/posts.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function GET() {
  const base = config.site.replace(/\/$/, '');
  const day = (iso) => (iso ? iso.slice(0, 10) : undefined);
  const newest = day(posts[0]?.date);

  const pages = [
    { loc: '/', lastmod: newest, priority: '1.0', changefreq: 'daily' },
    { loc: '/posts/', lastmod: newest, priority: '0.8', changefreq: 'daily' },
    { loc: '/rubrics/', lastmod: newest, priority: '0.6', changefreq: 'weekly' },
    { loc: '/about/', priority: '0.6', changefreq: 'monthly' },
    ...allRubrics.map((r) => ({
      loc: `/rubrics/${r.slug}/`,
      lastmod: day(posts.find((p) => p.rubric.slug === r.slug)?.date),
      priority: '0.7',
      changefreq: 'weekly',
    })),
    ...posts.map((p) => ({ loc: `/posts/${p.id}/`, lastmod: day(p.date), priority: '0.8', changefreq: 'monthly' })),
  ];

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .map(
        (p) =>
          `  <url><loc>${esc(base + p.loc)}</loc>` +
          (p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : '') +
          `<changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`,
      )
      .join('\n') +
    '\n</urlset>\n';

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
