export const addItemToCart = (cart, product, quantity) => {
  const itemInCart = cart.find((item) => item.id === product.id);
  const currentQuantity = itemInCart ? itemInCart.quantity : 0;

  if (currentQuantity + quantity > product.stock) {
    return {
      cart,
      error: `Solo quedan ${product.stock} unidades de ${product.title}`,
    };
  }

  const nextCart = itemInCart
    ? cart.map((item) => (
      item.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    ))
    : [...cart, { ...product, quantity }];

  return { cart: nextCart, error: null };
};

export const removeItemFromCart = (cart, id) => cart.filter((item) => item.id !== id);

export const cartQuantity = (cart) => cart.reduce(
  (acc, item) => acc + item.quantity,
  0
);

export const cartTotal = (cart) => cart.reduce(
  (acc, item) => acc + item.price * item.quantity,
  0
);
