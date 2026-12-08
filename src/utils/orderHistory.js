/**
 * Devuelve el recorrido de estados del pedido en orden cronológico.
 * Los pedidos anteriores al historial solo tienen la fecha de creación,
 * así que se completa con el estado actual y su última actualización.
 */
export const getOrderHistory = (order) => {
  if (!order) return [];

  const entries = [...(order.historial || [])];

  if (!entries.some((entry) => entry.estado === 'pendiente')) {
    entries.unshift({ estado: 'pendiente', fecha: order.creadoEn });
  }

  const lastStatus = entries[entries.length - 1]?.estado;
  if (order.estado && order.estado !== lastStatus) {
    entries.push({ estado: order.estado, fecha: order.actualizadoEn || order.creadoEn });
  }

  return entries;
};
