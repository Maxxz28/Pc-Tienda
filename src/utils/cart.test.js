import { describe, expect, it } from 'vitest';
import {
  addItemToCart,
  cartQuantity,
  cartTotal,
  removeItemFromCart,
} from './cart';

const mouse = { id: 'p1', title: 'Mouse', price: 100, stock: 3 };
const keyboard = { id: 'p2', title: 'Teclado', price: 250, stock: 5 };

describe('addItemToCart', () => {
  it('agrega un producto nuevo con la cantidad indicada', () => {
    const result = addItemToCart([], mouse, 2);
    expect(result.error).toBeNull();
    expect(result.cart).toEqual([{ ...mouse, quantity: 2 }]);
  });

  it('suma la cantidad cuando el producto ya está en el carrito', () => {
    const cart = [{ ...mouse, quantity: 1 }];
    const result = addItemToCart(cart, mouse, 2);
    expect(result.cart[0].quantity).toBe(3);
    expect(result.cart).toHaveLength(1);
  });

  it('no modifica el carrito original', () => {
    const cart = [{ ...mouse, quantity: 1 }];
    addItemToCart(cart, mouse, 1);
    expect(cart[0].quantity).toBe(1);
  });

  it('rechaza la operación cuando supera el stock disponible', () => {
    const cart = [{ ...mouse, quantity: 2 }];
    const result = addItemToCart(cart, mouse, 2);
    expect(result.error).toBe('Solo quedan 3 unidades de Mouse');
    expect(result.cart).toBe(cart);
  });

  it('permite usar exactamente todo el stock', () => {
    const result = addItemToCart([], mouse, 3);
    expect(result.error).toBeNull();
    expect(result.cart[0].quantity).toBe(3);
  });
});

describe('removeItemFromCart', () => {
  it('quita solo el producto indicado', () => {
    const cart = [
      { ...mouse, quantity: 1 },
      { ...keyboard, quantity: 1 },
    ];
    const result = removeItemFromCart(cart, 'p1');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('p2');
  });

  it('devuelve el mismo contenido si el producto no existe', () => {
    const cart = [{ ...mouse, quantity: 1 }];
    expect(removeItemFromCart(cart, 'p9')).toEqual(cart);
  });
});

describe('totales del carrito', () => {
  it('suma las cantidades de todos los productos', () => {
    const cart = [
      { ...mouse, quantity: 2 },
      { ...keyboard, quantity: 3 },
    ];
    expect(cartQuantity(cart)).toBe(5);
  });

  it('suma el precio por cantidad', () => {
    const cart = [
      { ...mouse, quantity: 2 },
      { ...keyboard, quantity: 1 },
    ];
    expect(cartTotal(cart)).toBe(450);
  });

  it('devuelve cero con el carrito vacío', () => {
    expect(cartQuantity([])).toBe(0);
    expect(cartTotal([])).toBe(0);
  });
});
