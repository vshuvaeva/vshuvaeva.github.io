// RSS-лента последних постов: её читают поисковики, агрегаторы и RSS-читалки.
import { posts, config } from '../lib/posts.js';

const esc = (s = '') =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const base = config.site.replace(/\/$/, '');
  const items = posts.slice(0, 50).map((p) => {
    const link = `${base}/posts/${p.id}/`;
    return [
      '    <item>',
      `      <title>${esc(p.title)}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="true">${link}</guid>`,
      p.date ? `      <pubDate>${new Date(p.date).toUTCString()}</pubDate>` : '',
      `      <category>${esc(p.rubric.name)}</category>`,
      `      <description>${esc(p.excerpt)}</description>`,
      '    </item>',
    ]
      .filter(Boolean)
      .join('\n');
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(config.title)}</title>
    <link>${base}/</link>
    <description>${esc(config.description)}</description>
    <language>ru</language>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
