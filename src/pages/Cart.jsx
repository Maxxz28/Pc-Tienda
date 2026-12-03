import { useContext } from 'react';
import { CartContext } from '../context/cart';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { FaTrashAlt } from 'react-icons/fa';
import Seo from '../components/Seo/Seo';
import {
  CartContainer,
  CartEmpty,
  CartItems,
  CartItem,
  ItemDetails,
  ItemSubtotal,
  CartSummary,
  CartActions,
} from './Cart.styles';

const Cart = () => {
  const { cart, removeFromCart, clearCart, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <CartEmpty>
        <Seo title="Carrito" />
        <h2>Tu carrito está vacío</h2>
        <Button as={Link} to="/productos" variant="primary">Ver productos</Button>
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
              <p>Precio unitario: ${item.price}</p>
              <p>Cantidad: {item.quantity}</p>
              <ItemSubtotal>Subtotal: ${item.price * item.quantity}</ItemSubtotal>
            </ItemDetails>
            <Button variant="outline-danger" size="sm" onClick={() => removeFromCart(item.id)}>
              <FaTrashAlt className="me-2" /> Eliminar
            </Button>
          </CartItem>
        ))}
      </CartItems>
      <CartSummary>
        <h3>Total a pagar: ${totalPrice()}</h3>
        <CartActions>
          <Button variant="danger" onClick={clearCart}>Vaciar Carrito</Button>
          <Button as={Link} to="/checkout" variant="success">Proceder al pago</Button>
        </CartActions>
      </CartSummary>
    </CartContainer>
  );
};

export default Cart;
