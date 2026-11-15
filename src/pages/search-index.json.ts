import type { APIRoute } from 'astro';
import { getAllProducts } from '../data/products';

// Índice liviano para el buscador en vivo del header. Se genera como archivo
// estático en build y el header lo pide una sola vez (al primer foco).
export const GET: APIRoute = () => {
  const items = getAllProducts().map((p) => ({
    n: p.name,
    s: p.sku ?? '',
    p: p.price ?? '',
    i: p.image ?? '',
    u: `/producto/${p.slug}`,
  }));
  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
