import { useContext } from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { AuthContext } from '../../context/auth';
import Spinner from '../Spinner/Spinner';
import { DeniedWrapper } from './ProtectedRoute.styles';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, isAdmin, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <Spinner center label="Verificando sesión..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireAdmin && !isAdmin) {
    return (
      <DeniedWrapper>
        <h2>Acceso Denegado</h2>
        <p>Esta sección es exclusiva para administradores.</p>
        <Button as={Link} to="/" variant="primary">
          Volver al inicio
        </Button>
      </DeniedWrapper>
    );
  }

  return children;
};

export default ProtectedRoute;
