import { useContext } from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/cart';
import { CartLink, CartIndicator } from './CartWidget.styles';

const CartWidget = () => {
  const { totalQuantity } = useContext(CartContext);
  const qty = totalQuantity();

  return (
    <CartLink as={Link} to="/carrito" aria-label={`Carrito, ${qty} productos`}>
      <FiShoppingCart size={24} />
      {qty > 0 && <CartIndicator>{qty}</CartIndicator>}
    </CartLink>
  );
};

export default CartWidget;
