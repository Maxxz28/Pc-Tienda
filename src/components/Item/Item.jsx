import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaCartPlus } from 'react-icons/fa';
import { CartContext } from '../../context/cart';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import RatingStars from '../RatingStars/RatingStars';
import {
  ItemCard,
  ItemImage,
  ItemContent,
  ItemTitle,
  ItemPrice,
  ItemStock,
  ItemActions,
  ItemButton,
  ItemRating,
} from './Item.styles';

const Item = ({ product, rating }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <ItemCard>
      <FavoriteButton product={product} floating />
      <ItemImage src={product.image} alt={product.title} />
      <ItemContent>
        <ItemTitle>{product.title}</ItemTitle>
        {rating?.count > 0 && (
          <ItemRating>
            <RatingStars value={rating.value} count={rating.count} />
          </ItemRating>
        )}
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
