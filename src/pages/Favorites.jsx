import { useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Col, Row } from 'react-bootstrap';
import { FaHeartBroken } from 'react-icons/fa';
import Item from '../components/Item/Item';
import Seo from '../components/Seo/Seo';
import Spinner from '../components/Spinner/Spinner';
import { FavoritesContext } from '../context/favorites';
import { getProducts } from '../services/products';
import { getAllReviews } from '../services/reviews';
import { buildRatingMap } from '../utils/ratings';
import { formatFirebaseError } from '../utils/firebaseErrors';
import {
  EmptyFavorites,
  FavoritesContainer,
  FavoritesHeader,
  FavoritesGrid,
} from './Favorites.styles';

const Favorites = () => {
  const { favorites, loading: favoritesLoading } = useContext(FavoritesContext);
  const [products, setProducts] = useState([]);
  const [ratings, setRatings] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProducts();
        if (!cancelled) setProducts(data);
      } catch (err) {
        if (!cancelled) setError(formatFirebaseError(err));
      } finally {
        if (!cancelled) setLoading(false);
      }

      try {
        const reviews = await getAllReviews();
        if (!cancelled) setRatings(buildRatingMap(reviews));
      } catch (err) {
        console.warn('No se pudieron cargar las reseñas:', err);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [reloadToken]);

  const favoriteProducts = useMemo(
    () => products.filter((product) => favorites.includes(product.id)),
    [products, favorites]
  );

  const isLoading = loading || favoritesLoading;

  return (
    <FavoritesContainer>
      <Seo
        title="Mis favoritos"
        description="Los productos que guardaste en PC-Tienda."
      />

      <FavoritesHeader>
        <div>
          <h2>Mis favoritos</h2>
          <p>
            {favorites.length > 0
              ? `Tenés ${favorites.length} ${favorites.length === 1 ? 'producto guardado' : 'productos guardados'}.`
              : 'Guardá productos con el corazón para encontrarlos acá.'}
          </p>
        </div>
        <Button as={Link} to="/productos" variant="primary">
          Ir al catálogo
        </Button>
      </FavoritesHeader>

      {isLoading ? (
        <Spinner center size={40} label="Cargando favoritos..." />
      ) : error ? (
        <EmptyFavorites>
          <p>{error}</p>
          <Button variant="primary" onClick={() => setReloadToken((n) => n + 1)}>
            Reintentar
          </Button>
        </EmptyFavorites>
      ) : favoriteProducts.length === 0 ? (
        <EmptyFavorites>
          <FaHeartBroken size={38} />
          <h3>Todavía no guardaste ningún producto</h3>
          <p>Entrá al catálogo y tocá el corazón de los productos que te interesen.</p>
          <Button as={Link} to="/productos" variant="primary">
            Explorar productos
          </Button>
        </EmptyFavorites>
      ) : (
        <FavoritesGrid>
          <Row xs={1} sm={2} xl={3} className="g-3">
            {favoriteProducts.map((product) => (
              <Col key={product.id}>
                <Item product={product} rating={ratings[product.id]} />
              </Col>
            ))}
          </Row>
        </FavoritesGrid>
      )}
    </FavoritesContainer>
  );
};

export default Favorites;
