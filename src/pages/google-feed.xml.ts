import type { APIRoute } from 'astro';
import { getAllProducts } from '../data/products';
import { nicer, cleanDescription } from '../lib/text';

// Feed de productos para Google Merchant Center (RSS 2.0 + namespace g:).
// Se genera estático en cada build; en Merchant Center se registra como
// "Archivo → Obtención programada" apuntando a /google-feed.xml.
const SITE = 'https://productosnauticos.cl';
const BRAND = 'Productos Náuticos';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c] as string
  ));

// "$4.900" -> 4900 (CLP, sin decimales). Devuelve null si no hay precio válido.
const parsePrice = (p: string | null): number | null => {
  if (!p) return null;
  const n = parseInt(p.replace(/[^\d]/g, ''), 10);
  return Number.isFinite(n) && n > 0 ? n : null;
};

export const GET: APIRoute = () => {
  const items: string[] = [];

  for (const p of getAllProducts()) {
    const price = parsePrice(p.price);
    // Google rechaza productos sin precio o sin imagen: los omitimos.
    if (!price || !p.image) continue;

    const title = esc(nicer(p.name)).slice(0, 150);
    const desc = esc(cleanDescription(p.name, p.description)).slice(0, 5000);
    const link = `${SITE}/producto/${p.slug}`;

    items.push(
      `    <item>\n` +
      `      <g:id>${esc(p.slug)}</g:id>\n` +
      `      <title>${title}</title>\n` +
      `      <description>${desc}</description>\n` +
      `      <link>${link}</link>\n` +
      `      <g:image_link>${esc(p.image)}</g:image_link>\n` +
      `      <g:condition>new</g:condition>\n` +
      `      <g:availability>in_stock</g:availability>\n` +
      `      <g:price>${price} CLP</g:price>\n` +
      `      <g:brand>${esc(BRAND)}</g:brand>\n` +
      (p.sku ? `      <g:mpn>${esc(p.sku)}</g:mpn>\n` : '') +
      `      <g:identifier_exists>no</g:identifier_exists>\n` +
      `    </item>`
    );
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n` +
    `  <channel>\n` +
    `    <title>${esc(BRAND)}</title>\n` +
    `    <link>${SITE}</link>\n` +
    `    <description>Catálogo de regalos náuticos personalizados</description>\n` +
    items.join('\n') + '\n' +
    `  </channel>\n` +
    `</rss>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
