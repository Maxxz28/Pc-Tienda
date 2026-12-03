import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaCartPlus } from 'react-icons/fa';
import { CartContext } from '../../context/cart';
import {
  ItemCard,
  ItemImage,
  ItemContent,
  ItemTitle,
  ItemPrice,
  ItemStock,
  ItemActions,
  ItemButton,
} from './Item.styles';

const Item = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <ItemCard>
      <ItemImage src={product.image} alt={product.title} />
      <ItemContent>
        <ItemTitle>{product.title}</ItemTitle>
        <ItemPrice>${product.price.toLocaleString('es-AR')}</ItemPrice>
        <ItemStock>Stock disponible: {product.stock}</ItemStock>
        <ItemActions>
          <ItemButton as={Link} to={`/producto/${product.id}`}>
            Ver Detalles
          </ItemButton>
          <ItemButton $variant="ghost" type="button" onClick={() => addToCart(product, 1)}>
            <FaCartPlus size={14} /> Al Carrito
          </ItemButton>
        </ItemActions>
      </ItemContent>
    </ItemCard>
  );
};

export default Item;
