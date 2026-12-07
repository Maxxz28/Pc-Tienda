import { useContext } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { FavoritesContext } from '../../context/favorites';
import { FavoriteToggle } from './FavoriteButton.styles';

const FavoriteButton = ({ product, floating = false, size = 18 }) => {
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
  const active = isFavorite(product.id);

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(product);
  };

  return (
    <FavoriteToggle
      type="button"
      $active={active}
      $floating={floating}
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Quitar ${product.title} de favoritos` : `Guardar ${product.title} en favoritos`}
      title={active ? 'Quitar de favoritos' : 'Guardar en favoritos'}
    >
      {active ? <FaHeart size={size} /> : <FaRegHeart size={size} />}
    </FavoriteToggle>
  );
};

export default FavoriteButton;
