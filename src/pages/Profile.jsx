import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import { FaBoxOpen, FaHeart, FaSignOutAlt } from 'react-icons/fa';
import Spinner from '../components/Spinner/Spinner';
import Seo from '../components/Seo/Seo';
import OrderTimeline from '../components/OrderTimeline/OrderTimeline';
import { AuthContext } from '../context/auth';
import { cancelOrderByUser, getOrdersByUser, ORDER_STATUSES } from '../services/orders';
import { formatDateTime } from '../utils/dates';
import { formatFirebaseError } from '../utils/firebaseErrors';
import {
  ProfileContainer,
  ProfileCard,
  ProfileHeader,
  ProfileActions,
  OrdersList,
  OrderCard,
  OrderHeader,
  OrderDate,
  OrderStatus,
  OrderItems,
  OrderItemRow,
  OrderTotal,
  OrderCustomer,
  OrdersEmpty,
  OrdersError,
  OrderFooter,
} from './Profile.styles';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);
  const [cancelingId, setCancelingId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const loadOrders = async () => {
      if (!user?.uid) return;
      setLoading(true);
      setError(null);

      try {
        const data = await getOrdersByUser(user.uid);
        if (!cancelled) setOrders(data);
      } catch (err) {
        if (!cancelled) setError(formatFirebaseError(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadOrders();
    return () => { cancelled = true; };
  }, [user?.uid, reloadToken]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getStatus = (estado) =>
    ORDER_STATUSES.find((status) => status.id === estado) || ORDER_STATUSES[0];

  const handleCancel = async (order) => {
    const result = await Swal.fire({
      title: '¿Cancelar pedido?',
      text: `Vas a cancelar la orden #${order.id.slice(0, 8).toUpperCase()}. Esta acción no se puede deshacer.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, cancelar',
      cancelButtonText: 'Volver',
      confirmButtonColor: '#dc2626',
    });

    if (!result.isConfirmed) return;

    setCancelingId(order.id);
    try {
      await cancelOrderByUser(order.id, user.uid);
      setOrders((prev) => prev.map((item) => (
        item.id === order.id
          ? { ...item, estado: 'cancelado', actualizadoEn: new Date() }
          : item
      )));
      toast.success('Pedido cancelado.');
    } catch (err) {
      toast.error(formatFirebaseError(err));
    } finally {
      setCancelingId(null);
    }
  };

  if (!user) return null;

  return (
    <ProfileContainer>
      <Seo title="Mi perfil" />
      <ProfileCard>
        <ProfileHeader>
          <div>
            <h2>Mi Perfil</h2>
            <p>{user.email}</p>
          </div>
          <ProfileActions>
            <Button as={Link} to="/favoritos" variant="secondary">
              <FaHeart className="me-2" /> Mis favoritos
            </Button>
            <Button variant="danger" onClick={handleLogout}>
              <FaSignOutAlt className="me-2" /> Cerrar Sesión
            </Button>
          </ProfileActions>
        </ProfileHeader>

        <h3 className="mb-3" style={{ color: 'var(--text-color)' }}>Historial de compras</h3>

        {loading ? (
          <Spinner center size={34} label="Cargando tus compras..." />
        ) : error ? (
          <OrdersError>
            <p>{error}</p>
            <Button variant="primary" size="sm" onClick={() => setReloadToken((n) => n + 1)}>
              Reintentar
            </Button>
          </OrdersError>
        ) : orders.length === 0 ? (
          <OrdersEmpty>
            <FaBoxOpen size={34} />
            <h4>Todavía no realizaste ninguna compra</h4>
            <p>Cuando confirmes un pedido, va a aparecer acá con su estado.</p>
            <Button as={Link} to="/productos" variant="primary">
              Ver productos
            </Button>
          </OrdersEmpty>
        ) : (
          <OrdersList>
            {orders.map((order) => {
              const status = getStatus(order.estado);

              return (
                <OrderCard key={order.id}>
                  <OrderHeader>
                    <div>
                      <strong>Orden #{order.id.slice(0, 8).toUpperCase()}</strong>
                      <OrderDate>{formatDateTime(order.creadoEn)}</OrderDate>
                    </div>
                    <OrderStatus $status={status.id}>{status.label}</OrderStatus>
                  </OrderHeader>

                  <OrderCustomer>
                    Enviado a: {order.datos?.nombre} {order.datos?.apellido}
                  </OrderCustomer>

                  <OrderItems>
                    {order.items.map((item, index) => (
                      <OrderItemRow key={`${order.id}-${item.id}-${index}`}>
                        <span>{item.quantity}x {item.title}</span>
                        <span>${(item.price * item.quantity).toLocaleString('es-AR')}</span>
                      </OrderItemRow>
                    ))}
                  </OrderItems>

                  {order.descuento > 0 && (
                    <OrderItemRow>
                      <span>Descuento{order.cupon ? ` (${order.cupon})` : ''}</span>
                      <span style={{ color: 'var(--success-color)' }}>
                        -${order.descuento.toLocaleString('es-AR')}
                      </span>
                    </OrderItemRow>
                  )}

                  <OrderTotal>
                    <span>Total:</span>
                    <span>${order.total.toLocaleString('es-AR')}</span>
                  </OrderTotal>

                  <OrderTimeline order={order} title="Estado del pedido" />

                  {order.estado === 'pendiente' && (
                    <OrderFooter>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleCancel(order)}
                        disabled={cancelingId === order.id}
                      >
                        {cancelingId === order.id ? 'Cancelando...' : 'Cancelar pedido'}
                      </Button>
                    </OrderFooter>
                  )}
                </OrderCard>
              );
            })}
          </OrdersList>
        )}
      </ProfileCard>
    </ProfileContainer>
  );
};

export default Profile;
