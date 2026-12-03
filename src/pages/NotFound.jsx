import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { FaHome } from 'react-icons/fa';
import Seo from '../components/Seo/Seo';
import { NotFoundWrapper } from './NotFound.styles';

const NotFound = () => {
  return (
    <NotFoundWrapper>
      <Seo title="Página no encontrada" />
      <div className="code">404</div>
      <h1>Página no encontrada</h1>
      <p>La dirección que buscás no existe o fue movida.</p>
      <Button as={Link} to="/" variant="primary">
        <FaHome className="me-2" /> Volver al inicio
      </Button>
    </NotFoundWrapper>
  );
};

export default NotFound;
