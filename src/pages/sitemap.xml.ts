// sitemap.xml.ts - Mapa do site para buscadores (gerado no build).
// Páginas de conteúdo vêm de src/data/publicadas.ts (só as publicadas entram).
import type { APIRoute } from 'astro';
import { PUBLICADAS } from '../data/publicadas';

const site = 'https://jamildentista.com.br';

const pages = ['/', ...PUBLICADAS, '/politica-de-privacidade/'];

export const GET: APIRoute = () => {
  const urls = pages.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
