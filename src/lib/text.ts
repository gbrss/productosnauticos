// Utilidades de texto compartidas por el feed de Google y el schema de las fichas.
// Objetivo: títulos y descripciones que cumplan las políticas de Merchant
// Center (sin MAYÚSCULAS forzadas, sin texto promocional ni llamados a la acción).

const SMALL = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'con', 'y', 'o', 'a', 'en', 'para', 'por', 'un', 'una', 'al', 'su']);

/** "LLAVERO ANCLA DE BRONCE" -> "Llavero Ancla de Bronce" */
export const nicer = (s: string): string =>
  s.toLowerCase().split(/\s+/).filter(Boolean).map((w, i) =>
    i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)
  ).join(' ');

// Fragmentos promocionales / llamados a la acción / datos de contacto.
const PROMO = /(cont[aá]ct[eé]nos|cont[aá]ctanos|a pedido|bajo pedido|whats\s?app|cotiza|ll[aá]ma(nos)?|escr[ií]be(nos)?|s[ií]guenos|tel[eé]fono|\+?56\s?9\s?\d|oferta|descuento|env[ií]o gratis|gratis|promoci[oó]n)/i;

// Pasa un segmento mayormente en mayúsculas a oración; deja el resto igual.
const sentenceCase = (seg: string): string => {
  const letters = (seg.match(/[a-záéíóúüñ]/gi) || []).length;
  const upper = (seg.match(/[A-ZÁÉÍÓÚÜÑ]/g) || []).length;
  let out = seg;
  if (letters > 0 && upper / letters > 0.6) out = seg.toLowerCase();
  return out.charAt(0).toUpperCase() + out.slice(1);
};

/**
 * Descripción apta para Google: quita llamados a la acción y signos "!",
 * normaliza mayúsculas y, si sólo quedan medidas, antepone el nombre.
 */
export const cleanDescription = (name: string, raw: string | null): string => {
  const d = (raw || '').replace(/\s+/g, ' ').trim();
  const parts = d.split(/\s*[|·]\s*/).map((p) => p.trim()).filter(Boolean);
  const kept = parts
    .filter((p) => !PROMO.test(p))
    .map((p) => p.replace(/!+/g, '').replace(/\s+,/g, ',').trim())
    .filter(Boolean)
    .map(sentenceCase);
  let out = kept.join('. ').replace(/\.\s*\./g, '.').trim();
  if (!out || /^(Peso:|Dimensiones:)/i.test(out)) {
    out = out ? `${nicer(name)}. ${out}` : nicer(name);
  }
  return out;
};
