import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { CartContext } from './cart';
import {
  addItemToCart,
  cartQuantity,
  cartTotal,
  removeItemFromCart,
} from '../utils/cart';

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity) => {
    const result = addItemToCart(cart, product, quantity);

    if (result.error) {
      toast.error(result.error);
      return false;
    }

    setCart(result.cart);
    toast.success(`Agregaste ${product.title} al carrito`);
    return true;
  };

  const removeFromCart = (id) => {
    setCart(removeItemFromCart(cart, id));
  };

  const clearCart = () => setCart([]);

  const isInCart = (id) => {
    return cart.some(item => item.id === id);
  };

  const totalQuantity = () => cartQuantity(cart);
  const totalPrice = () => cartTotal(cart);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      isInCart,
      totalQuantity,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};
