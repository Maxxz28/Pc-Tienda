import { useMemo, useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaSearch, FaSyncAlt, FaTrash } from 'react-icons/fa';
import Spinner from '../Spinner/Spinner';
import RatingStars from '../RatingStars/RatingStars';
import { formatDateTime } from '../../utils/dates';
import {
  TableContainer,
  AdminTable,
  TableMeta,
  ActionButton,
} from '../../pages/Admin.styles';
import {
  ReviewsHeader,
  ReviewsToolbar,
  ReviewsError,
  ReviewsEmpty,
  ReviewComment,
} from './AdminReviews.styles';

const AdminReviews = ({ reviews = [], products = [], loading, error, onRefresh, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const productMap = useMemo(
    () => Object.fromEntries(products.map((product) => [product.id, product.title])),
    [products]
  );

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return reviews;

    return reviews.filter((review) => {
      const product = productMap[review.productId] || '';
      return (
        product.toLowerCase().includes(term) ||
        review.userName.toLowerCase().includes(term) ||
        review.comment.toLowerCase().includes(term)
      );
    });
  }, [reviews, searchTerm, productMap]);

  return (
    <div>
      <ReviewsHeader>
        <div>
          <h3>Reseñas</h3>
          <p>Moderá las opiniones que dejan los clientes en los productos.</p>
        </div>
        <Button variant="secondary" onClick={onRefresh}>
          <FaSyncAlt className="me-2" size={13} /> Actualizar
        </Button>
      </ReviewsHeader>

      <ReviewsToolbar>
        <FaSearch size={14} />
        <input
          type="search"
          placeholder="Buscar por producto, usuario o comentario..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          aria-label="Buscar reseñas"
        />
      </ReviewsToolbar>

      {loading ? (
        <Spinner center size={34} label="Cargando reseñas..." />
      ) : error ? (
        <ReviewsError>
          <p>{error}</p>
          <Button variant="primary" size="sm" onClick={onRefresh}>Reintentar</Button>
        </ReviewsError>
      ) : reviews.length === 0 ? (
        <ReviewsEmpty>
          <h4>Todavía no hay reseñas</h4>
          <p>Cuando un cliente opine sobre un producto, va a aparecer acá.</p>
        </ReviewsEmpty>
      ) : (
        <TableContainer>
          <AdminTable hover responsive>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Usuario</th>
                <th>Puntuación</th>
                <th>Comentario</th>
                <th>Fecha</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4" style={{ color: 'var(--text-muted)' }}>
                    No se encontraron reseñas con esa búsqueda.
                  </td>
                </tr>
              ) : (
                filtered.map((review) => (
                  <tr key={`${review.productId}-${review.userId}`}>
                    <td>
                      <strong>{productMap[review.productId] || 'Producto eliminado'}</strong>
                    </td>
                    <td>
                      {review.userName}
                      <br />
                      <TableMeta>{formatDateTime(review.actualizadoEn || review.creadoEn)}</TableMeta>
                    </td>
                    <td>
                      <RatingStars
                        value={review.rating}
                        count={0}
                        size={13}
                        showValue={false}
                        showCount={false}
                      />
                    </td>
                    <td>
                      <ReviewComment>{review.comment || '-'}</ReviewComment>
                    </td>
                    <td>
                      <TableMeta>{formatDateTime(review.creadoEn)}</TableMeta>
                    </td>
                    <td>
                      <ActionButton
                        type="button"
                        $variant="delete"
                        title="Eliminar reseña"
                        aria-label={`Eliminar reseña de ${review.userName}`}
                        onClick={() => onDelete(review)}
                      >
                        <FaTrash size={15} />
                      </ActionButton>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </AdminTable>
        </TableContainer>
      )}
    </div>
  );
};

export default AdminReviews;
