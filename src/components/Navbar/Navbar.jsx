import { useContext, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaMoon, FaSun, FaUserAlt, FaSearch, FaHeart } from 'react-icons/fa';
import CartWidget from './CartWidget';
import { ThemeContext } from '../../context/theme';
import { AuthContext } from '../../context/auth';
import { FavoritesContext } from '../../context/favorites';
import {
  NavRoot,
  NavContainer,
  Brand,
  BrandAccent,
  NavList,
  NavItemLink,
  NavActions,
  SearchForm,
  SearchInput,
  SearchButton,
  IconsGroup,
  IconButton,
  AuthLink,
  AuthName,
  FavoriteLink,
  FavoriteBadge,
} from './Navbar.styles';

const getSearchFromUrl = () => new URLSearchParams(window.location.search).get('search') || '';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { isAuthenticated, isAdmin, user } = useContext(AuthContext);
  const { count: favoritesCount } = useContext(FavoritesContext);
  const [searchTerm, setSearchTerm] = useState(getSearchFromUrl);
  const [scrolled, setScrolled] = useState(false);
  const debounceRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Sombra suave cuando la página se desplaza y la navbar queda fija arriba.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sincroniza el buscador cuando el usuario usa atrás/adelante del navegador.
  useEffect(() => {
    const syncFromHistory = () => setSearchTerm(getSearchFromUrl());

    window.addEventListener('popstate', syncFromHistory);
    return () => {
      window.removeEventListener('popstate', syncFromHistory);
      clearTimeout(debounceRef.current);
    };
  }, []);

  // Búsqueda en tiempo real: navega con debounce mientras se escribe.
  const handleChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);

    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const term = value.trim();

      if (term.length >= 1) {
        navigate(`/productos?search=${encodeURIComponent(term)}`, { replace: true });
      } else if (term.length === 0 && window.location.pathname === '/productos') {
        navigate('/productos', { replace: true });
      }
    }, 350);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    clearTimeout(debounceRef.current);

    const term = searchTerm.trim();
    navigate(term ? `/productos?search=${encodeURIComponent(term)}` : '/productos');
  };

  const clearSearch = () => setSearchTerm('');

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <NavRoot $scrolled={scrolled}>
      <NavContainer>
        <Brand as={Link} to="/" onClick={clearSearch}>
          PC-<BrandAccent>Tienda</BrandAccent>
        </Brand>

        <NavList>
          <li>
            <NavItemLink as={Link} to="/" onClick={clearSearch} $active={isActive('/')}>
              Inicio
            </NavItemLink>
          </li>
          <li>
            <NavItemLink as={Link} to="/productos" onClick={clearSearch} $active={isActive('/productos')}>
              Productos
            </NavItemLink>
          </li>
          <li>
            <NavItemLink as={Link} to="/nosotros" onClick={clearSearch} $active={isActive('/nosotros')}>
              Nosotros
            </NavItemLink>
          </li>
          <li>
            <NavItemLink as={Link} to="/contacto" onClick={clearSearch} $active={isActive('/contacto')}>
              Contacto
            </NavItemLink>
          </li>
          {isAdmin && (
            <li>
              <NavItemLink as={Link} to="/admin" onClick={clearSearch} $accent>
                Panel Admin
              </NavItemLink>
            </li>
          )}
        </NavList>

        <NavActions>
          <SearchForm onSubmit={handleSearch} role="search">
            <SearchInput
              type="search"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={handleChange}
              aria-label="Buscar productos"
            />
            <SearchButton type="submit" aria-label="Buscar">
              <FaSearch size={14} />
            </SearchButton>
          </SearchForm>

          <IconsGroup>
            <IconButton onClick={toggleTheme} aria-label="Cambiar tema">
              {theme === 'light' ? <FaMoon size={22} /> : <FaSun size={22} />}
            </IconButton>

            <CartWidget />

            <FavoriteLink as={Link} to="/favoritos" title="Mis favoritos" aria-label={`Mis favoritos (${favoritesCount})`}>
              <FaHeart size={22} />
              {favoritesCount > 0 && <FavoriteBadge>{favoritesCount}</FavoriteBadge>}
            </FavoriteLink>

            {isAuthenticated ? (
              <AuthLink as={Link} to="/perfil" title="Mi Perfil">
                <FaUserAlt size={22} />
                <AuthName>{user?.name}</AuthName>
              </AuthLink>
            ) : (
              <AuthLink as={Link} to="/login" title="Iniciar Sesión">
                <FaUserAlt size={22} />
                <AuthName>Ingresar</AuthName>
              </AuthLink>
            )}
          </IconsGroup>
        </NavActions>
      </NavContainer>
    </NavRoot>
  );
};

export default Navbar;
