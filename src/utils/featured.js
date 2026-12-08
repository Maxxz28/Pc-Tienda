/**
 * Reparte los destacados entre las categorías disponibles para que la home
 * no muestre cuatro productos del mismo tipo. Mantiene el orden recibido
 * dentro de cada categoría y completa dando una vuelta por cada una.
 */
export const pickFeaturedProducts = (products = [], count = 4) => {
  if (count <= 0) return [];

  const groups = [];
  const groupIndex = {};

  products.forEach((product) => {
    const category = product.category || 'otros';

    if (groupIndex[category] === undefined) {
      groupIndex[category] = groups.length;
      groups.push([]);
    }

    groups[groupIndex[category]].push(product);
  });

  const featured = [];
  let round = 0;

  while (featured.length < count) {
    let added = false;

    for (const group of groups) {
      const product = group[round];
      if (!product) continue;

      featured.push(product);
      added = true;

      if (featured.length === count) return featured;
    }

    if (!added) break;
    round += 1;
  }

  return featured;
};
