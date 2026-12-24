import { AppConfig, indexedPages } from '@/utils/AppConfig';

export function GET() {
  const urls = indexedPages.map(
    (path) => `  <url><loc>${AppConfig.origin}${path}</loc></url>`
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
}
