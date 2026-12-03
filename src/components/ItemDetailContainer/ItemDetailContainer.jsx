import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Row, Col, Button } from 'react-bootstrap';
import { CartContext } from '../../context/cart';
import ItemCount from '../ItemCount/ItemCount';
import Spinner from '../Spinner/Spinner';
import Seo from '../Seo/Seo';
import { getProductById } from '../../services/products';
import { formatFirebaseError } from '../../utils/firebaseErrors';
import {
  DetailWrapper,
  DetailImage,
  DetailInfo,
  Category,
  Price,
  Description,
  StockInfo,
  OutOfStock,
  ErrorBox,
} from './ItemDetailContainer.styles';

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);
  const { addToCart } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const foundProduct = await getProductById(id);
        if (cancelled) return;

        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError('El producto no existe o fue eliminado.');
        }
      } catch (err) {
        if (!cancelled) setError(formatFirebaseError(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProduct();
    return () => { cancelled = true; };
  }, [id, reloadToken]);

  const handleAddToCart = (quantity) => {
    const addedOk = addToCart(product, quantity);
    if (addedOk) setAdded(true);
  };

  if (loading) return <Spinner center size={40} label="Cargando detalle..." />;

  if (error) {
    return (
      <ErrorBox>
        <Seo title="Producto no encontrado" />
        <h2>Ups...</h2>
        <p className="text-muted my-3">{error}</p>
        <Button variant="primary" className="me-3" onClick={() => setReloadToken((n) => n + 1)}>
          Reintentar
        </Button>
        <Button as={Link} to="/productos" variant="primary">
          Volver al catálogo
        </Button>
      </ErrorBox>
    );
  }

  if (!product) return null;

  return (
    <DetailWrapper>
      <Seo title={product.title} description={product.description?.slice(0, 155)} />
      <Row className="g-4 align-items-center">
        <Col md={6}>
          <DetailImage>
            <img src={product.image} alt={product.title} />
          </DetailImage>
        </Col>
        <Col md={6}>
          <DetailInfo>
            <h2>{product.title}</h2>
            <Category>Categoría: {product.category}</Category>
            <Price>${product.price.toLocaleString('es-AR')}</Price>
            <Description>{product.description}</Description>
            <StockInfo>Stock disponible: {product.stock}</StockInfo>

            {product.stock === 0 ? (
              <OutOfStock>Sin stock por el momento.</OutOfStock>
            ) : added ? (
              <Button as={Link} to="/carrito" variant="primary" className="d-block w-100 py-2">
                Terminar mi compra
              </Button>
            ) : (
              <ItemCount stock={product.stock} initial={1} onAdd={handleAddToCart} />
            )}
          </DetailInfo>
        </Col>
      </Row>
    </DetailWrapper>
  );
};

export default ItemDetailContainer;
