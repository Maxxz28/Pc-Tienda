import { describe, expect, it } from 'vitest';
import { getOrderHistory } from './orderHistory';

const createdAt = new Date(2026, 11, 1, 10, 0);
const updatedAt = new Date(2026, 11, 4, 18, 30);

describe('getOrderHistory', () => {
  it('devuelve una lista vacía sin pedido', () => {
    expect(getOrderHistory(null)).toEqual([]);
    expect(getOrderHistory(undefined)).toEqual([]);
  });

  it('respeta el historial guardado', () => {
    const order = {
      estado: 'enviado',
      creadoEn: createdAt,
      actualizadoEn: updatedAt,
      historial: [
        { estado: 'pendiente', fecha: createdAt },
        { estado: 'enviado', fecha: updatedAt },
      ],
    };

    expect(getOrderHistory(order)).toEqual(order.historial);
  });

  it('reconstruye un pedido viejo pendiente', () => {
    const order = { estado: 'pendiente', creadoEn: createdAt };
    expect(getOrderHistory(order)).toEqual([
      { estado: 'pendiente', fecha: createdAt },
    ]);
  });

  it('reconstruye un pedido viejo cancelado', () => {
    const order = {
      estado: 'cancelado',
      creadoEn: createdAt,
      actualizadoEn: updatedAt,
    };

    expect(getOrderHistory(order)).toEqual([
      { estado: 'pendiente', fecha: createdAt },
      { estado: 'cancelado', fecha: updatedAt },
    ]);
  });

  it('agrega el estado inicial si el historial empieza más adelante', () => {
    const order = {
      estado: 'cancelado',
      creadoEn: createdAt,
      actualizadoEn: updatedAt,
      historial: [{ estado: 'cancelado', fecha: updatedAt }],
    };

    expect(getOrderHistory(order)).toEqual([
      { estado: 'pendiente', fecha: createdAt },
      { estado: 'cancelado', fecha: updatedAt },
    ]);
  });

  it('agrega el estado actual si todavía no está en el historial', () => {
    const order = {
      estado: 'entregado',
      creadoEn: createdAt,
      actualizadoEn: updatedAt,
      historial: [{ estado: 'pendiente', fecha: createdAt }],
    };

    expect(getOrderHistory(order)).toEqual([
      { estado: 'pendiente', fecha: createdAt },
      { estado: 'entregado', fecha: updatedAt },
    ]);
  });

  it('no duplica el estado actual cuando ya es el último', () => {
    const order = {
      estado: 'pendiente',
      creadoEn: createdAt,
      historial: [{ estado: 'pendiente', fecha: createdAt }],
    };

    expect(getOrderHistory(order)).toHaveLength(1);
  });
});
