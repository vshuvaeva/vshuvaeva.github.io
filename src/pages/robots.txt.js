// robots.txt: разрешаем поисковикам всё и показываем, где карта сайта.
import { config } from '../lib/posts.js';

export function GET() {
  const base = config.site.replace(/\/$/, '');
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
