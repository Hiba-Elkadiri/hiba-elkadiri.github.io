import { site } from '../data/site.js';
import { cases, casePath } from '../data/projects.js';
export const GET = () => {
  const pairs = [['/', '/en/'], ...cases.map((p) => [casePath(p, 'fr'), casePath(p, 'en')])], d = new Date().toISOString().slice(0, 10);
  const alt = (l, p) => `<xhtml:link rel="alternate" hreflang="${l}" href="${site.url}${p}"/>`;
  const urls = pairs.flatMap(([f, e]) => [f, e].map((p) => `<url><loc>${site.url}${p}</loc><lastmod>${d}</lastmod>${alt('fr', f)}${alt('en', e)}${alt('x-default', f)}</url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
