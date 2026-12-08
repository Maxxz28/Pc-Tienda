import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Row, Col, Button, Form } from 'react-bootstrap';
import { FaRegStar, FaStar, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import { CartContext } from '../../context/cart';
import { AuthContext } from '../../context/auth';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import ItemCount from '../ItemCount/ItemCount';
import RatingStars from '../RatingStars/RatingStars';
import Spinner from '../Spinner/Spinner';
import Seo, { SITE_URL } from '../Seo/Seo';
import { getProductById } from '../../services/products';
import {
  deleteReview,
  getReviewsByProduct,
  saveReview,
} from '../../services/reviews';
import { formatFirebaseError } from '../../utils/firebaseErrors';
import { formatDate } from '../../utils/dates';
import {
  DetailWrapper,
  DetailImage,
  DetailInfo,
  DetailTitleRow,
  Category,
  Price,
  Description,
  StockInfo,
  OutOfStock,
  ErrorBox,
  ReviewsSection,
  ReviewsHeader,
  ReviewsSummary,
  ReviewForm,
  StarPicker,
  ReviewList,
  ReviewItem,
  ReviewMeta,
  ReviewComment,
  ReviewActions,
  LoginPrompt,
  ReviewsEmpty,
} from './ItemDetailContainer.styles';

const ProductReviewForm = ({ myReview, saving, deleting, onSubmit, onDelete }) => {
  const [rating, setRating] = useState(myReview?.rating || 0);
  const [comment, setComment] = useState(myReview?.comment || '');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(rating, comment);
  };

  return (
    <ReviewForm onSubmit={handleSubmit}>
      <h4>{myReview ? 'Actualizá tu opinión' : 'Dejá tu opinión'}</h4>
      <StarPicker>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            aria-label={`${star} ${star === 1 ? 'estrella' : 'estrellas'}`}
            aria-pressed={rating === star}
            data-active={star <= rating}
          >
            {star <= rating ? <FaStar size={24} /> : <FaRegStar size={24} />}
          </button>
        ))}
      </StarPicker>
      <Form.Control
        as="textarea"
        rows={3}
        placeholder="¿Qué te pareció el producto? Contanos tu experiencia."
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        maxLength={500}
      />
      <ReviewActions>
        <Button type="submit" variant="primary" disabled={saving}>
          {saving
            ? 'Guardando...'
            : myReview
              ? 'Actualizar opinión'
              : 'Publicar opinión'}
        </Button>
        {myReview && (
          <Button
            type="button"
            variant="danger"
            onClick={onDelete}
            disabled={deleting}
          >
            <FaTrash size={13} className="me-2" />
            {deleting ? 'Eliminando...' : 'Eliminar'}
          </Button>
        )}
      </ReviewActions>
    </ReviewForm>
  );
};

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [added, setAdded] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsReload, setReviewsReload] = useState(0);
  const [savingReview, setSavingReview] = useState(false);
  const [deletingReview, setDeletingReview] = useState(false);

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

  useEffect(() => {
    let cancelled = false;

    const loadReviews = async () => {
      setReviewsLoading(true);
      try {
        const data = await getReviewsByProduct(id);
        if (!cancelled) setReviews(data);
      } catch (err) {
        console.warn('No se pudieron cargar las opiniones:', err);
      } finally {
        if (!cancelled) setReviewsLoading(false);
      }
    };

    loadReviews();
    return () => { cancelled = true; };
  }, [id, reviewsReload]);

  const myReview = reviews.find((review) => review.userId === user?.uid);

  const handleAddToCart = (quantity) => {
    const addedOk = addToCart(product, quantity);
    if (addedOk) setAdded(true);
  };

  const handleReviewSubmit = async (rating, comment) => {
    if (!user) {
      toast.info('Iniciá sesión para dejar tu opinión.');
      return;
    }

    if (!rating) {
      toast.error('Elegí una puntuación de 1 a 5 estrellas.');
      return;
    }

    if (comment.trim().length < 4) {
      toast.error('Escribí un comentario breve sobre el producto.');
      return;
    }

    setSavingReview(true);
    try {
      await saveReview({
        productId: product.id,
        userId: user.uid,
        userName: user.name,
        rating,
        comment,
      });
      toast.success('¡Gracias por compartir tu opinión!');
      setReviewsReload((value) => value + 1);
    } catch (err) {
      toast.error(formatFirebaseError(err));
    } finally {
      setSavingReview(false);
    }
  };

  const handleDeleteReview = async () => {
    const result = await Swal.fire({
      title: '¿Eliminar tu opinión?',
      text: 'Tu reseña va a desaparecer del producto.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#dc2626',
      background: 'var(--card-bg)',
      color: 'var(--text-color)',
    });

    if (!result.isConfirmed) return;

    setDeletingReview(true);
    try {
      await deleteReview(product.id, user.uid);
      toast.success('Tu opinión fue eliminada.');
      setReviewsReload((value) => value + 1);
    } catch (err) {
      toast.error(formatFirebaseError(err));
    } finally {
      setDeletingReview(false);
    }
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

  const averageRating = reviews.length
    ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
    : 0;

  const productUrl = `${SITE_URL}/producto/${product.id}`;
  const productImage = product.image?.startsWith('http')
    ? product.image
    : `${SITE_URL}${product.image}`;

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    sku: product.id,
    category: product.category,
    ...(product.image && { image: productImage }),
    offers: {
      '@type': 'Offer',
      url: productUrl,
      price: product.price,
      priceCurrency: 'ARS',
      availability: product.stock > 0
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
    ...(reviews.length > 0 && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: Number(averageRating.toFixed(1)),
        reviewCount: reviews.length,
      },
    }),
  };

  return (
    <DetailWrapper>
      <Seo
        title={product.title}
        description={product.description?.slice(0, 155)}
        path={`/producto/${product.id}`}
        type="product"
        image={product.image}
        jsonLd={productJsonLd}
      />
      <Row className="g-4 align-items-center">
        <Col md={6}>
          <DetailImage>
            <img src={product.image} alt={product.title} />
          </DetailImage>
        </Col>
        <Col md={6}>
          <DetailInfo>
            <DetailTitleRow>
              <h2>{product.title}</h2>
              <FavoriteButton product={product} size={20} />
            </DetailTitleRow>
            <Category>Categoría: {product.category}</Category>
            <RatingStars value={averageRating} count={reviews.length} size={16} />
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

      <ReviewsSection>
        <ReviewsHeader>
          <div>
            <h3>Opiniones de compradores</h3>
            <ReviewsSummary>
              <RatingStars value={averageRating} count={reviews.length} size={18} />
              <span>
                {reviews.length === 0
                  ? 'Todavía no hay opiniones.'
                  : `${reviews.length} ${reviews.length === 1 ? 'opinión' : 'opiniones'} en total`}
              </span>
            </ReviewsSummary>
          </div>
        </ReviewsHeader>

        {user ? (
          <ProductReviewForm
            key={`${myReview?.actualizadoEn?.getTime?.() || 'new'}`}
            myReview={myReview}
            saving={savingReview}
            deleting={deletingReview}
            onSubmit={handleReviewSubmit}
            onDelete={handleDeleteReview}
          />
        ) : (
          <LoginPrompt>
            Para dejar tu opinión, <Link to="/login">iniciá sesión</Link>.
          </LoginPrompt>
        )}

        {reviewsLoading ? (
          <Spinner center size={30} label="Cargando opiniones..." />
        ) : reviews.length === 0 ? (
          <ReviewsEmpty>Sé el primero en opinar sobre este producto.</ReviewsEmpty>
        ) : (
          <ReviewList>
            {reviews.map((review) => (
              <ReviewItem key={review.id}>
                <ReviewMeta>
                  <strong>{review.userName}</strong>
                  <span>{formatDate(review.actualizadoEn || review.creadoEn)}</span>
                </ReviewMeta>
                <RatingStars value={review.rating} count={0} size={13} showCount={false} />
                <ReviewComment>{review.comment}</ReviewComment>
              </ReviewItem>
            ))}
          </ReviewList>
        )}
      </ReviewsSection>
    </DetailWrapper>
  );
};

export default ItemDetailContainer;
