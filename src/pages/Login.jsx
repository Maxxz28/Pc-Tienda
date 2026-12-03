import { useState, useContext } from 'react';
import { AuthContext } from '../context/auth';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';
import Spinner from '../components/Spinner/Spinner';
import Seo from '../components/Seo/Seo';
import { LoginContainer, LoginForm, LoginError, ToggleMode } from './Login.styles';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, register, isAuthenticated, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  if (loading) {
    return <Spinner center label="Verificando sesión..." />;
  }

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isRegistering) {
      if (!email || !username || !password || !confirmPassword) {
        setError('Por favor, completa todos los campos.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Las contraseñas no coinciden.');
        return;
      }

      setSubmitting(true);
      const result = await register(email, username, password);
      setSubmitting(false);

      if (result.success) {
        navigate(from, { replace: true });
      } else {
        setError(result.error);
      }
    } else {
      if (!email || !password) {
        setError('Por favor, ingresa tu correo y contraseña.');
        return;
      }

      setSubmitting(true);
      const result = await login(email, password);
      setSubmitting(false);

      if (result.success) {
        navigate(from, { replace: true });
      } else {
        setError(result.error);
      }
    }
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <LoginContainer>
      <Seo title={isRegistering ? 'Crear cuenta' : 'Iniciar sesión'} />
      <LoginForm onSubmit={handleSubmit}>
        <h2>{isRegistering ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
        {error && <LoginError>{error}</LoginError>}

        {isRegistering && (
          <Form.Group className="mb-3" controlId="username">
            <Form.Label>Nombre de Usuario:</Form.Label>
            <Form.Control
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ej: Maxxz"
              disabled={submitting}
            />
          </Form.Group>
        )}

        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Correo electrónico:</Form.Label>
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
            autoComplete="email"
            disabled={submitting}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="password">
          <Form.Label>Contraseña:</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min. 8 caracteres, 1 mayúscula, 1 número"
            autoComplete={isRegistering ? 'new-password' : 'current-password'}
            disabled={submitting}
          />
        </Form.Group>

        {isRegistering && (
          <Form.Group className="mb-3" controlId="confirmPassword">
            <Form.Label>Repetir contraseña:</Form.Label>
            <Form.Control
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repetí tu contraseña"
              autoComplete="new-password"
              disabled={submitting}
            />
          </Form.Group>
        )}

        <Button type="submit" variant="primary" className="w-100 py-2 mt-3" disabled={submitting}>
          {submitting ? (
            <Spinner size={20} label={isRegistering ? 'Creando cuenta...' : 'Ingresando...'} />
          ) : (
            isRegistering ? 'Registrarse' : 'Ingresar'
          )}
        </Button>

        <ToggleMode>
          {isRegistering ? '¿Ya tienes una cuenta?' : '¿No tienes cuenta?'}
          <button type="button" onClick={toggleMode} disabled={submitting}>
            {isRegistering ? 'Inicia sesión' : 'Regístrate'}
          </button>
        </ToggleMode>
      </LoginForm>
    </LoginContainer>
  );
};

export default Login;
