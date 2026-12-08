import { describe, expect, it } from 'vitest';
import { pickFeaturedProducts } from './featured';

const products = [
  { id: 'a1', category: 'perifericos' },
  { id: 'a2', category: 'perifericos' },
  { id: 'a3', category: 'perifericos' },
  { id: 'b1', category: 'monitores' },
  { id: 'b2', category: 'monitores' },
  { id: 'c1', category: 'componentes' },
];

describe('pickFeaturedProducts', () => {
  it('devuelve una lista vacía sin productos', () => {
    expect(pickFeaturedProducts()).toEqual([]);
    expect(pickFeaturedProducts([], 4)).toEqual([]);
  });

  it('toma primero uno de cada categoría', () => {
    const featured = pickFeaturedProducts(products, 3);
    expect(featured.map((product) => product.id)).toEqual(['a1', 'b1', 'c1']);
  });

  it('completa la selección con las categorías que tienen más productos', () => {
    const featured = pickFeaturedProducts(products, 5);
    expect(featured.map((product) => product.id)).toEqual([
      'a1',
      'b1',
      'c1',
      'a2',
      'b2',
    ]);
  });

  it('no repite productos cuando hay menos que los pedidos', () => {
    const featured = pickFeaturedProducts(products, 20);
    expect(featured).toHaveLength(products.length);
    expect(new Set(featured.map((product) => product.id)).size).toBe(products.length);
  });

  it('agrupa los productos sin categoría como otros', () => {
    const mixed = [
      { id: 'x1' },
      { id: 'y1', category: 'monitores' },
      { id: 'x2' },
    ];

    expect(pickFeaturedProducts(mixed, 2).map((product) => product.id)).toEqual([
      'x1',
      'y1',
    ]);
  });

  it('devuelve una lista vacía si la cantidad pedida es cero', () => {
    expect(pickFeaturedProducts(products, 0)).toEqual([]);
  });
});
