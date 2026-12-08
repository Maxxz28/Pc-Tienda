import { describe, expect, it } from 'vitest';
import { buildRatingMap } from './ratings';

describe('buildRatingMap', () => {
  it('devuelve un objeto vacío sin reseñas', () => {
    expect(buildRatingMap()).toEqual({});
    expect(buildRatingMap([])).toEqual({});
  });

  it('calcula el promedio y la cantidad por producto', () => {
    const reviews = [
      { productId: 'p1', rating: 5 },
      { productId: 'p1', rating: 3 },
      { productId: 'p2', rating: 4 },
    ];

    expect(buildRatingMap(reviews)).toEqual({
      p1: { value: 4, count: 2 },
      p2: { value: 4, count: 1 },
    });
  });

  it('ignora las reseñas sin producto', () => {
    const reviews = [
      { productId: '', rating: 5 },
      { productId: 'p1', rating: 5 },
    ];

    expect(buildRatingMap(reviews)).toEqual({
      p1: { value: 5, count: 1 },
    });
  });

  it('conserva los promedios con decimales', () => {
    const reviews = [
      { productId: 'p1', rating: 5 },
      { productId: 'p1', rating: 4 },
      { productId: 'p1', rating: 4 },
    ];

    expect(buildRatingMap(reviews).p1.value).toBeCloseTo(4.33, 2);
    expect(buildRatingMap(reviews).p1.count).toBe(3);
  });
});
