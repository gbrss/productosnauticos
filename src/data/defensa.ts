import { getAllProducts } from './products';
import type { Product } from './products';

/**
 * Árbol de "FF.AA., Carabineros y Gendarmería"
 * (estructura de nautigift.cl/catalogo/catalogo-defensa-y-seguridad).
 *
 * Cada hoja arma su lista de productos con:
 *  - `skus`: los productos que muestra el listado de nautigift.cl (en ese orden de origen).
 *  - `rutas`: además, cualquier producto de products.ts cuya URL de nautigift cuelgue de
 *    /tienda/defensa-y-seguridad/<ruta>/ (nautigift corta sus listados en 20 productos por
 *    página, así que esto completa los que quedan en las páginas siguientes).
 *  - `extra`: filtro opcional para completar secciones internas de Ejército.
 */
export interface NodoDefensa {
  slug: string;
  nombre: string;
  imagen: string;
  /** Si ya existe otra página para esta sección (ej. Infantería de Marina). */
  enlace?: string;
  hijos?: NodoDefensa[];
  skus?: string[];
  rutas?: string[];
  extra?: (p: Product) => boolean;
}

const delEjercito = (p: Product) => (p.url ?? '').includes('/tienda/defensa-y-seguridad/ejercito/');
const esIM = (p: Product) => p.category === 'infanteria-de-marina';
const esEscudoIM = (p: Product) => esIM(p) && ((p.sku ?? '').startsWith('E-112') || p.name.startsWith('ESCUDO'));

export const nodosDefensa: NodoDefensa[] = [
  {
    slug: 'ejercito',
    nombre: 'Ejército',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/04/Ejercito-Redondo_Redondo.png?fit=300%2C300&ssl=1',
    hijos: [
      {
        slug: 'articulos-personales',
        nombre: 'Artículos Personales Ejército',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/05/V-500-EJ.jpg?fit=300%2C300&ssl=1',
        skus: ["I-101", "I-100", "C-601-EJ", "V-700-EJ", "C-611-EJ", "P-106-EJ", "C-600-EJ", "P-027-EJ", "AW-100-EJ", "V-604-EJ", "C-480-EJ", "V-500-EJ", "P-016-EJ2", "G-101", "P-301-EJ", "P-065-EJ", "P-400-EJ", "P-094-A", "A-400", "P-096-B"],
      },
      {
        slug: 'bustos-y-figuras',
        nombre: 'Bustos y Figuras Ejército',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/05/S-102-A-3.jpg?fit=300%2C300&ssl=1',
        skus: ["S-107", "S-102-E", "B-299-C", "S-202-A", "S-102-B", "S-201", "S-102", "S-102-H", "S-102-G", "B-299-D", "S-202-C", "S-202-B", "S-102-F", "S-102-D", "S-200", "S-202", "S-102-A2", "S-102-C", "T-200", "E-350-A"],
        extra: (p) => delEjercito(p) && p.category === 'bustos-figuras-y-maquetas',
      },
      {
        slug: 'cajas-y-cofres',
        nombre: 'Cajas y Cofres Ejército',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/08/E-450-EJ-2.jpg?fit=300%2C300&ssl=1',
        skus: ["P-400-EJ", "A-302-EJ", "P-200-EJ", "E-450-EJ"],
      },
      {
        slug: 'coleccion',
        nombre: 'Colección Ejército',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/05/20200418_093626.jpg?fit=300%2C300&ssl=1',
        skus: ["C-302-EJ", "C-010", "C-020", "T-200"],
      },
      {
        slug: 'galvanos',
        nombre: 'Galvanos Ejército',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2022/08/S-202-B.jpg?fit=300%2C300&ssl=1',
        skus: ["B-300-B", "B-300-A", "B-300-B1", "B-550", "B-299-B", "B-299-A", "B-298-B", "B-298-A", "B-298-B1", "B-298-A1", "B-551", "B-310-C", "B-310-B", "B-304-B", "B-299-C", "B-310-A", "B-462", "B-304-A", "R-345", "S-202-A"],
        extra: (p) => delEjercito(p) && /^GALVANO/i.test(p.name),
      },
      {
        slug: 'llaveros',
        nombre: 'Llaveros Ejército',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/05/L-070.jpg?fit=300%2C300&ssl=1',
        skus: ["L-152-EJ", "P-027-EJ", "L-126", "L-089", "L-070", "L-107-A", "G-101"],
      },
      {
        slug: 'accesorios',
        nombre: 'Piochas, Pins, Parches y Accesorios Ejército',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/04/PL-100-2.jpg?fit=300%2C300&ssl=1',
        skus: ["J-102-EJ", "J-102", "PG-102", "PG-101", "PG-100", "PL-103", "J-201", "PL-100", "PL-102-B", "PL-102-A", "J-308", "J-303"],
      },
      {
        slug: 'placas-de-bronce',
        nombre: 'Placas de Bronce Ejército',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/06/D-650-F.jpg?fit=300%2C300&ssl=1',
        skus: ["D-634", "D-650-C", "D-650-B", "D-650-H", "D-650-G", "D-650-E", "D-656-A", "D-650-F", "B-465"],
      },
      {
        slug: 'tazas-mug-y-botellas',
        nombre: 'Tazas, Mug y Botellas Ejército',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/05/M-550-EJ.jpg?fit=300%2C300&ssl=1',
        skus: ["S-091", "S-091-A", "S-091-C", "S-091-B", "S-400", "M-550-EJ", "M-520-EJ", "S-301", "T-100-EJ"],
      },
    ],
  },
  {
    slug: 'fuerza-aerea',
    nombre: 'Fuerza Aérea',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/04/Fuerza-Aerea-Redondo_Redondo.png?fit=300%2C300&ssl=1',
    skus: ["C-601-FA", "V-700-FA", "J-102-FA", "J-102", "C-611-FA", "L-152-FA", "C-600-FA", "PG-102", "PG-101", "PG-100", "S-092", "P-027-FA", "C-302-FA", "S-092-C", "S-092-B", "S-092-A", "L-089", "L-150", "L-072", "AW-100-FA"],
    rutas: ['fuerza-aerea'],
  },
  {
    slug: 'carabineros',
    nombre: 'Carabineros',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/04/Carabineros-Redondo_Redondo.png?fit=300%2C300&ssl=1',
    skus: ["C-601-CA", "V-700-CA", "J-102-CA", "J-102", "C-611-CA", "C-600-CA", "L-152-CA", "PG-102", "PG-101", "PG-100", "P-106-CA", "S-093-A", "S-095-A", "C-302-CA", "P-027-CA", "S-079-CA", "L-089", "L-073", "AW-100-CA", "V-604-CA"],
    rutas: ['carabineros'],
  },
  {
    slug: 'gendarmeria',
    nombre: 'Gendarmería',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/04/Gendarmeria-Redondo_Redondo.png?fit=300%2C300&ssl=1',
    skus: ["C-601-GE", "V-700-GE", "J-102-GE", "J-102", "C-611-GE", "L-152-GE", "C-600-GE", "PG-102", "PG-101", "PG-100", "P-106-GE", "P-027-GE", "C-302-GE", "S-094-B", "S-094-A", "L-089", "L-074", "L-074-A", "AW-100-GE", "V-604-GE"],
    rutas: ['gendarmeria'],
  },
  {
    slug: 'infanteria-de-marina',
    nombre: 'Infantería de Marina',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/04/Infanteria-de-Marina-Redondo_Redondo.png?fit=300%2C300&ssl=1',
    hijos: [
      {
        slug: 'escudos',
        nombre: 'Escudos Infantería de Marina',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/07/E-112-B3.jpg?fit=300%2C300&ssl=1',
        extra: esEscudoIM,
      },
      {
        slug: 'regalos',
        nombre: 'Regalos Infantería de Marina',
        imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/07/V-700-IM-2.jpg?fit=300%2C300&ssl=1',
        extra: (p) => esIM(p) && !esEscudoIM(p),
      },
    ],
  },
  {
    slug: 'buzos-tacticos',
    nombre: 'Buzos Tácticos',
    imagen: 'https://i0.wp.com/nautigift.cl/wp-content/uploads/2021/04/Buzos-Tacticos-Redondo_Redondo.png?fit=300%2C300&ssl=1',
    skus: ["V-700-BT", "J-102-BT", "J-102", "L-152-BT", "PG-102", "PG-101", "PG-100", "P-106-BT", "C-302-BT", "P-027-BT", "L-089", "AW-100-BT", "V-604-BT", "P-165-BT", "V-500-BT", "J-201", "G-101", "P-400-BT", "P-065-BT", "M-520-BT"],
    rutas: ['buzos-tacticos'],
  },
];

const precioNumero = (p: Product): number => {
  const m = (p.price ?? '').match(/[\d.]+/);
  return m ? parseInt(m[0].replace(/\./g, ''), 10) : Infinity;
};

/** Productos de una hoja: listado de origen + los de products.ts que cuelgan de sus rutas, de menor a mayor precio. */
export function getProductosNodo(nodo: NodoDefensa): Product[] {
  const todos = getAllProducts();

  // Un SKU puede repetirse en varias categorías: se prefiere el de "defensa-y-seguridad".
  const porSku = new Map<string, Product>();
  for (const p of todos) {
    if (!p.sku) continue;
    const previo = porSku.get(p.sku);
    if (!previo || (p.category === 'defensa-y-seguridad' && previo.category !== 'defensa-y-seguridad')) {
      porSku.set(p.sku, p);
    }
  }

  const vistos = new Set<string>();
  const salida: Product[] = [];
  const agregar = (p?: Product) => {
    if (!p) return;
    const clave = p.sku ?? p.slug;
    if (vistos.has(clave)) return;
    vistos.add(clave);
    salida.push(p);
  };

  (nodo.skus ?? []).forEach((sku) => agregar(porSku.get(sku)));
  for (const p of todos) {
    const porRuta = nodo.rutas?.some((r) => (p.url ?? '').includes(`/tienda/defensa-y-seguridad/${r}/`));
    if (porRuta || nodo.extra?.(p)) agregar(p);
  }
  return salida.sort((a, b) => precioNumero(a) - precioNumero(b));
}

/** Busca un nodo por su ruta ("ejercito" o "ejercito/galvanos"). */
export function getNodoPorRuta(ruta: string): { nodo: NodoDefensa; padre?: NodoDefensa } | undefined {
  const [a, b] = ruta.split('/');
  const nivel1 = nodosDefensa.find((n) => n.slug === a);
  if (!nivel1) return undefined;
  if (!b) return { nodo: nivel1 };
  const nivel2 = nivel1.hijos?.find((n) => n.slug === b);
  return nivel2 ? { nodo: nivel2, padre: nivel1 } : undefined;
}
