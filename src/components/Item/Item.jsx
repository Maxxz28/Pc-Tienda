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
  ItemMeta,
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
      <ItemImage src={product.image} alt={product.title} loading="lazy" />
      <ItemContent>
        <ItemTitle>{product.title}</ItemTitle>
        <ItemRating>
          {rating?.count > 0 && <RatingStars value={rating.value} count={rating.count} />}
        </ItemRating>
        <ItemMeta>
          <ItemPrice>${product.price.toLocaleString('es-AR')}</ItemPrice>
          <ItemStock $low={product.stock <= 5} $out={product.stock === 0}>
            {product.stock > 0 ? `${product.stock} disponibles` : 'Sin stock'}
          </ItemStock>
        </ItemMeta>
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
