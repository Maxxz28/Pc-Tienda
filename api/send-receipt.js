const RESEND_ENDPOINT = 'https://api.resend.com/emails';

const escapeHtml = (value = '') => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const formatCurrency = (value) => `$${Number(value || 0).toLocaleString('es-AR')}`;

const buildHtml = ({ nombre, orderId, items, subtotal, descuento, cupon, total }) => {
  const rows = items.map((item) => `
    <tr>
      <td style="padding:8px 0; border-bottom:1px solid #e5e7eb;">
        ${escapeHtml(item.quantity)}x ${escapeHtml(item.title)}
      </td>
      <td style="padding:8px 0; border-bottom:1px solid #e5e7eb; text-align:right; white-space:nowrap;">
        ${formatCurrency(Number(item.price) * Number(item.quantity))}
      </td>
    </tr>
  `).join('');

  return `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 560px; margin: 0 auto; color: #1f2937;">
      <h1 style="color:#2563eb; font-size: 22px;">PC-Tienda</h1>
      <p>Hola ${escapeHtml(nombre)},</p>
      <p>¡Gracias por tu compra! Este es el recibo de tu pedido <strong>#${escapeHtml(orderId)}</strong>.</p>
      <table style="width:100%; border-collapse: collapse; margin: 20px 0;">
        <tbody>${rows}</tbody>
      </table>
      <p style="display:flex; justify-content:space-between; margin: 4px 0;">
        <span>Subtotal</span><span>${formatCurrency(subtotal)}</span>
      </p>
      ${descuento > 0 ? `
        <p style="display:flex; justify-content:space-between; margin: 4px 0; color:#16a34a;">
          <span>Descuento${cupon ? ` (${escapeHtml(cupon)})` : ''}</span>
          <span>-${formatCurrency(descuento)}</span>
        </p>` : ''}
      <p style="display:flex; justify-content:space-between; margin: 12px 0; font-size: 18px; font-weight: bold;">
        <span>Total</span><span>${formatCurrency(total)}</span>
      </p>
      <p style="font-size: 12px; color:#6b7280; margin-top: 24px;">
        Podés seguir el estado de tu pedido desde la sección “Mis pedidos” de la tienda.
      </p>
    </div>
  `;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ sent: false, error: 'Método no permitido.' });
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // Sin clave configurada el pedido se guarda igual: solo no se envía el correo.
    return res.status(200).json({ sent: false, reason: 'not-configured' });
  }

  const {
    to,
    nombre = '',
    orderId,
    items = [],
    subtotal = 0,
    descuento = 0,
    cupon = null,
    total = 0,
  } = req.body || {};

  if (!to || !orderId) {
    return res.status(400).json({ sent: false, error: 'Faltan datos del recibo.' });
  }

  const from = process.env.RECEIPT_FROM || 'PC-Tienda <onboarding@resend.dev>';

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Tu compra en PC-Tienda #${orderId}`,
        html: buildHtml({ nombre, orderId, items, subtotal, descuento, cupon, total }),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error('Resend error:', detail);
      return res.status(502).json({ sent: false, error: 'No se pudo enviar el correo.' });
    }

    return res.status(200).json({ sent: true });
  } catch (error) {
    console.error('Send receipt error:', error);
    return res.status(500).json({ sent: false, error: 'Error inesperado al enviar el correo.' });
  }
}
