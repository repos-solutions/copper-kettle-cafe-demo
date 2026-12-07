/**
 * Generates /robots.txt at build time, pointing crawlers to the sitemap.
 * Crawling is always allowed: when site.seo.allowIndexing is false, pages carry
 * a "noindex" tag instead, which search engines can only see if they can crawl.
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (site) lines.push('', `Sitemap: ${new URL('sitemap-index.xml', site).href}`);
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
