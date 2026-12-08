export const buildRatingMap = (reviews = []) => {
  const map = {};

  reviews.forEach((review) => {
    if (!review.productId) return;
    const current = map[review.productId] || { total: 0, count: 0 };
    current.total += review.rating;
    current.count += 1;
    map[review.productId] = current;
  });

  return Object.fromEntries(
    Object.entries(map).map(([productId, value]) => [
      productId,
      {
        value: value.count ? value.total / value.count : 0,
        count: value.count,
      },
    ])
  );
};
