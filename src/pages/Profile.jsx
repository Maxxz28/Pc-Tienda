import { useContext, useMemo } from 'react';
import { AuthContext } from '../context/auth';
import { useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { FaSignOutAlt } from 'react-icons/fa';
import Seo from '../components/Seo/Seo';
import {
  ProfileContainer,
  ProfileCard,
  ProfileHeader,
  OrdersList,
  OrderCard,
  OrderHeader,
  OrderItems,
  OrderItemRow,
  OrderTotal,
} from './Profile.styles';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const orders = useMemo(() => {
    if (!user) return [];
    const savedOrders = JSON.parse(localStorage.getItem(`orders_${user.email}`)) || [];
    // Ordenar por fecha, más recientes primero
    return savedOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/');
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
          <Button variant="danger" onClick={handleLogout}>
            <FaSignOutAlt className="me-2" /> Cerrar Sesión
          </Button>
        </ProfileHeader>

        <h3 className="mb-3" style={{ color: 'var(--text-color)' }}>Historial de Órdenes</h3>

        {orders.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>Aún no has realizado ninguna compra.</p>
        ) : (
          <OrdersList>
            {orders.map((order) => (
              <OrderCard key={order.id}>
                <OrderHeader>
                  <strong>Orden: {order.id}</strong>
                  <span>{new Date(order.date).toLocaleDateString()}</span>
                </OrderHeader>
                <OrderItems>
                  {order.items.map((item, index) => (
                    <OrderItemRow key={index}>
                      <span>{item.quantity}x {item.title}</span>
                      <span>${item.price * item.quantity}</span>
                    </OrderItemRow>
                  ))}
                </OrderItems>
                <OrderTotal>
                  <span>Total:</span>
                  <span>${order.total}</span>
                </OrderTotal>
              </OrderCard>
            ))}
          </OrdersList>
        )}
      </ProfileCard>
    </ProfileContainer>
  );
};

export default Profile;
