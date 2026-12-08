import { useContext } from 'react';
import { CartContext } from '../context/cart';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { FaShoppingCart, FaTrashAlt } from 'react-icons/fa';
import Seo from '../components/Seo/Seo';
import {
  CartContainer,
  CartEmpty,
  CartIcon,
  CartItems,
  CartItem,
  ItemDetails,
  ItemSubtotal,
  CartSummary,
  CartActions,
} from './Cart.styles';

const formatPrice = (value) => `$${value.toLocaleString('es-AR')}`;

const Cart = () => {
  const { cart, removeFromCart, clearCart, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <CartEmpty>
        <Seo title="Carrito" />
        <CartIcon>
          <FaShoppingCart size={44} />
        </CartIcon>
        <h2>Tu carrito está vacío</h2>
        <p>Todavía no agregaste productos. Mirá el catálogo y armá tu setup.</p>
        <Button as={Link} to="/productos" variant="primary" size="lg">
          Ver productos
        </Button>
      </CartEmpty>
    );
  }

  return (
    <CartContainer>
      <Seo title="Carrito" description="Revisá los productos de tu carrito antes de finalizar la compra." />
      <h2>Tu Carrito</h2>
      <CartItems>
        {cart.map((item) => (
          <CartItem key={item.id}>
            <img src={item.image} alt={item.title} />
            <ItemDetails>
              <h3>{item.title}</h3>
              <p>Precio unitario: {formatPrice(item.price)}</p>
              <p>Cantidad: {item.quantity}</p>
              <ItemSubtotal>Subtotal: {formatPrice(item.price * item.quantity)}</ItemSubtotal>
            </ItemDetails>
            <Button variant="outline-danger" size="sm" onClick={() => removeFromCart(item.id)}>
              <FaTrashAlt className="me-2" /> Eliminar
            </Button>
          </CartItem>
        ))}
      </CartItems>
      <CartSummary>
        <h3>Total a pagar: {formatPrice(totalPrice())}</h3>
        <CartActions>
          <Button variant="outline-danger" onClick={clearCart}>Vaciar carrito</Button>
          <Button as={Link} to="/checkout" variant="primary">Proceder al pago</Button>
        </CartActions>
      </CartSummary>
    </CartContainer>
  );
};

export default Cart;
