import { getProductBySlug } from './products';
import type { Product } from './products';

/**
 * Subcategorías de "Galvanos para Empresas e Instituciones"
 * (estructura de nautigift.cl/catalogo/catalogo-galvanos-y-piochas).
 *
 * `productos` son slugs de products.ts: los productos nuevos viven en la
 * categoría "galvanos-empresas" y los que ya existían en otras categorías
 * (campanas, claraboyas, etc.) se referencian sin duplicarse.
 */
export interface SubcategoriaGalvanos {
  slug: string;
  nombre: string;
  descripcion: string;
  imagen: string;
  productos: string[];
}

export const subcategoriasGalvanos: SubcategoriaGalvanos[] = [
  {
    slug: 'galvanos-campana',
    nombre: 'Galvanos Campana',
    descripcion: 'Galvanos con campana de bronce.',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/03/B-453-B.jpg?fit=300%2C300&ssl=1',
    productos: [
      'campanas-b-399',
      'campanas-b-454-a',
      'campanas-b-453-a',
      'campanas-b-453-b',
      'campanas-b-454-b',
      'campanas-b-455-c',
      'campanas-b-454-c',
    ],
  },
  {
    slug: 'galvanos-claraboya',
    nombre: 'Galvanos Claraboya',
    descripcion: 'Galvanos con claraboya de bronce.',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/03/Untitled-3-01.png?fit=300%2C300&ssl=1',
    productos: [
      'claraboyas-b-450-b',
      'claraboyas-b-350-a',
      'claraboyas-b-350-c',
      'claraboyas-e-307-d',
      'claraboyas-b-460-a1',
      'claraboyas-b-460-b1',
      'claraboyas-b-460-c1',
      'relojes-e-instrumentos-r-310-b',
      'claraboyas-b-470-e',
      'claraboyas-b-490-a',
      'claraboyas-b-470-d1',
      'claraboyas-e-307-c',
      'claraboyas-b-474-a',
      'escafandras-h-350',
    ],
  },
  {
    slug: 'galvanos-espada-naval',
    nombre: 'Galvanos Espada Naval',
    descripcion: 'Galvanos con espada naval.',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/03/Untitled-8-01.png?fit=300%2C300&ssl=1',
    // Esta subcategoría está vacía en nautigift.cl; se agregan los slugs cuando haya productos.
    productos: [],
  },
  {
    slug: 'galvanos-hoja-de-servicios',
    nombre: 'Galvanos Hoja de Servicios',
    descripcion: 'Galvanos hoja de servicios con placa grabada.',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/06/B-603.jpg?fit=300%2C300&ssl=1',
    productos: ['galvanos-empresas-b-603'],
  },
  {
    slug: 'galvanos-nauticos',
    nombre: 'Galvanos Náuticos',
    descripcion: 'Galvanos de temática náutica.',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/06/B-420-e1624463888606.jpg?fit=300%2C300&ssl=1',
    productos: [
      'galvanos-empresas-b-456-a',
      'galvanos-empresas-b-457',
      'galvanos-empresas-b-420',
      'galvanos-empresas-b-410',
      'galvanos-empresas-s-101-e',
      'galvanos-empresas-s-101-d',
      'galvanos-empresas-b-340',
      'galvanos-empresas-en-051',
      'bustos-figuras-y-maquetas-s-100-d',
      'galvanos-empresas-b-317',
      'galvanos-empresas-b-316',
      'galvanos-empresas-b-315',
      'galvanos-empresas-b-321',
      'galvanos-empresas-b-320',
      'galvanos-empresas-b-318',
      'galvanos-empresas-r-346',
      'galvanos-empresas-r-345',
      'galvanos-empresas-r-344',
      'galvanos-empresas-r-343',
      'galvanos-empresas-r-342',
    ],
  },
  {
    slug: 'galvanos-personalizados',
    nombre: 'Galvanos Personalizados',
    descripcion: 'Galvanos personalizados con logo o escudo de tu empresa o institución.',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/06/B-701.jpg?fit=300%2C300&ssl=1',
    productos: [
      'galvanos-empresas-b-500',
      'galvanos-empresas-e-050',
      'galvanos-empresas-b-702',
      'galvanos-empresas-b-340',
      'galvanos-empresas-en-051',
      'galvanos-empresas-b-600',
      'galvanos-empresas-b-701',
      'galvanos-empresas-b-700',
      'galvanos-empresas-b-800',
      'galvanos-empresas-b-317',
      'galvanos-empresas-b-316',
      'galvanos-empresas-b-315',
      'galvanos-empresas-b-321',
      'galvanos-empresas-b-320',
      'galvanos-empresas-b-318',
    ],
  },
];

/** Resuelve los slugs de una subcategoría a productos reales (ignora los que no existan). */
export function getProductosSubcategoria(sub: SubcategoriaGalvanos): Product[] {
  return sub.productos
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));
}
