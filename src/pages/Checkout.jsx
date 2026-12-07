import { useContext, useState } from 'react';
import { AuthContext } from '../context/auth';
import { CartContext } from '../context/cart';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Form, Row, Col } from 'react-bootstrap';
import Swal from 'sweetalert2';
import Seo from '../components/Seo/Seo';
import { createOrder } from '../services/orders';
import { formatFirebaseError } from '../utils/firebaseErrors';
import {
  CheckoutContainer,
  CheckoutPanel,
  FormError,
  SummaryList,
  SummaryItem,
  SummaryItemTitle,
  SummaryTotal,
  UserInfoBadge,
} from './Checkout.styles';

const Checkout = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    telefono: '',
    email: '',
    confirmEmail: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleComprar = async (e) => {
    e.preventDefault();
    setError('');

    // Validaciones
    if (!formData.nombre || !formData.apellido || !formData.telefono || !formData.email || !formData.confirmEmail) {
      setError('Por favor completa todos los campos de facturación.');
      return;
    }

    if (formData.email !== formData.confirmEmail) {
      setError('Los correos electrónicos no coinciden.');
      return;
    }

    if (cart.length === 0) {
      setError('Tu carrito está vacío.');
      return;
    }

    setSubmitting(true);

    try {
      const orderId = await createOrder({
        user,
        items: cart,
        total: totalPrice(),
        datos: { ...formData },
      });

      const shortId = orderId.slice(0, 8).toUpperCase();
      clearCart();

      await Swal.fire({
        title: '¡Compra confirmada!',
        html: `
          <p>Gracias por tu compra, <strong>${formData.nombre}</strong>.</p>
          <p>Tu número de orden es: <br/><b>#${shortId}</b></p>
          <p style="margin-top: 10px; font-size: 0.9em;">Hemos enviado el recibo a ${formData.email}</p>
        `,
        icon: 'success',
        confirmButtonColor: 'var(--btn-primary)',
        confirmButtonText: 'Ver mis pedidos',
      });

      navigate('/perfil');
    } catch (err) {
      setError(formatFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <CheckoutContainer style={{ maxWidth: '600px', margin: '0 auto' }}>
        <Seo title="Checkout" />
        <CheckoutPanel style={{ textAlign: 'center' }}>
          <h2>Proceso de Checkout</h2>
          <p style={{ color: 'var(--text-color)', marginBottom: '1.5rem' }}>
            No tienes productos en tu carrito para pagar.
          </p>
          <Button as={Link} to="/productos" variant="primary">Ir al catálogo</Button>
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
            <Button variant="danger" size="sm" onClick={logout}>Cerrar Sesión</Button>
          </div>
        </CheckoutPanel>
      </CheckoutContainer>
    );
  }

  return (
    <CheckoutContainer>
      <Seo title="Checkout" description="Completá tus datos de facturación para finalizar la compra." />

      {/* Lado Izquierdo: Formulario */}
      <CheckoutPanel>
        <h2>Datos de Facturación</h2>
        <UserInfoBadge>
          <span>Logueado como: <strong>{user?.name}</strong></span>
          <Button variant="link" size="sm" className="p-0" onClick={logout}>Salir</Button>
        </UserInfoBadge>

        <Form onSubmit={handleComprar}>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Nombre</Form.Label>
                <Form.Control type="text" name="nombre" value={formData.nombre} onChange={handleInputChange} placeholder="Tu nombre" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Apellido</Form.Label>
                <Form.Control type="text" name="apellido" value={formData.apellido} onChange={handleInputChange} placeholder="Tu apellido" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Teléfono</Form.Label>
                <Form.Control type="tel" name="telefono" value={formData.telefono} onChange={handleInputChange} placeholder="Ej: 11 1234-5678" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="correo@ejemplo.com" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Confirmar Email</Form.Label>
                <Form.Control type="email" name="confirmEmail" value={formData.confirmEmail} onChange={handleInputChange} placeholder="correo@ejemplo.com" />
              </Form.Group>
            </Col>
          </Row>

          {error && <FormError className="mt-3">{error}</FormError>}

          <Button type="submit" variant="primary" className="mt-4 w-100 py-2" disabled={submitting}>
            {submitting ? 'Generando orden...' : 'Generar Orden de Compra'}
          </Button>
        </Form>
      </CheckoutPanel>

      {/* Lado Derecho: Resumen */}
      <CheckoutPanel>
        <h3>Resumen de tu pedido</h3>
        <SummaryList>
          {cart.map((item) => (
            <SummaryItem key={item.id}>
              <SummaryItemTitle>{item.quantity}x {item.title}</SummaryItemTitle>
              <span>${item.price * item.quantity}</span>
            </SummaryItem>
          ))}
        </SummaryList>
        <SummaryTotal>
          <span>Total a pagar:</span>
          <span>${totalPrice()}</span>
        </SummaryTotal>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', margin: 0 }}>
          Pagos 100% seguros y encriptados.
        </p>
      </CheckoutPanel>
    </CheckoutContainer>
  );
};

export default Checkout;
