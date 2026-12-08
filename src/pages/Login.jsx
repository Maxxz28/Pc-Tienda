import { useState, useContext } from 'react';
import { AuthContext } from '../context/auth';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';
import Spinner from '../components/Spinner/Spinner';
import Seo from '../components/Seo/Seo';
import {
  LoginContainer,
  LoginForm,
  LoginError,
  LoginNotice,
  ForgotPassword,
  ToggleMode,
} from './Login.styles';

const Login = () => {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, register, resetPassword, isAuthenticated, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';
  const isRegistering = mode === 'register';
  const isResetting = mode === 'reset';

  if (loading) {
    return <Spinner center label="Verificando sesión..." />;
  }

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (isResetting) {
      if (!email) {
        setError('Ingresá el correo con el que te registraste.');
        return;
      }

      setSubmitting(true);
      const result = await resetPassword(email);
      setSubmitting(false);

      if (result.success) {
        setNotice('Si existe una cuenta con ese correo, te va a llegar un enlace para crear una contraseña nueva. Revisá también la carpeta de spam.');
      } else {
        setError(result.error);
      }
      return;
    }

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

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setNotice('');
    setPassword('');
    setConfirmPassword('');
  };

  const title = isResetting
    ? 'Recuperar contraseña'
    : isRegistering
      ? 'Crear Cuenta'
      : 'Iniciar Sesión';

  return (
    <LoginContainer>
      <Seo title={isResetting ? 'Recuperar contraseña' : isRegistering ? 'Crear cuenta' : 'Iniciar sesión'} />
      <LoginForm onSubmit={handleSubmit}>
        <h2>{title}</h2>

        {isResetting && (
          <p className="text-center text-muted small mb-4">
            Escribí tu correo y te enviamos un enlace para elegir una contraseña nueva.
          </p>
        )}

        {error && <LoginError>{error}</LoginError>}
        {notice && <LoginNotice>{notice}</LoginNotice>}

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

        {!isResetting && (
          <Form.Group className={isRegistering ? 'mb-3' : 'mb-2'} controlId="password">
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
        )}

        {!isRegistering && !isResetting && (
          <ForgotPassword
            type="button"
            onClick={() => changeMode('reset')}
            disabled={submitting}
          >
            ¿Olvidaste tu contraseña?
          </ForgotPassword>
        )}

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
            <Spinner
              size={20}
              label={
                isResetting
                  ? 'Enviando...'
                  : isRegistering
                    ? 'Creando cuenta...'
                    : 'Ingresando...'
              }
            />
          ) : (
            isResetting ? 'Enviar enlace' : isRegistering ? 'Registrarse' : 'Ingresar'
          )}
        </Button>

        <ToggleMode>
          {isResetting ? (
            <>
              ¿Ya la recordaste?
              <button type="button" onClick={() => changeMode('login')} disabled={submitting}>
                Volver a iniciar sesión
              </button>
            </>
          ) : (
            <>
              {isRegistering ? '¿Ya tienes una cuenta?' : '¿No tienes cuenta?'}
              <button
                type="button"
                onClick={() => changeMode(isRegistering ? 'login' : 'register')}
                disabled={submitting}
              >
                {isRegistering ? 'Inicia sesión' : 'Regístrate'}
              </button>
            </>
          )}
        </ToggleMode>
      </LoginForm>
    </LoginContainer>
  );
};

export default Login;
