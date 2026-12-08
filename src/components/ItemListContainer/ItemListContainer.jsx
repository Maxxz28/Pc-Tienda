import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { Row, Col, Pagination, Form, Button, Container } from 'react-bootstrap';
import { FaChevronRight, FaChevronDown } from 'react-icons/fa';
import Item from '../Item/Item';
import Spinner from '../Spinner/Spinner';
import Seo from '../Seo/Seo';
import { getProducts } from '../../services/products';
import { getAllReviews } from '../../services/reviews';
import { buildRatingMap } from '../../utils/ratings';
import { formatFirebaseError } from '../../utils/firebaseErrors';
import {
  CatalogLayout,
  Sidebar,
  SidebarTitle,
  SidebarList,
  SidebarItemGroup,
  SidebarLink,
  SidebarSubList,
  SidebarSubLink,
  CatalogMain,
  CatalogHeader,
  SortWrapper,
  ResultsCount,
  EmptyState,
  ErrorState,
} from './ItemListContainer.styles';

const PRODUCTS_PER_PAGE = 8;

const categories = [
  {
    id: 'componentes',
    name: 'Componentes',
    sub: [
      { id: 'fuentes', name: 'Fuentes de Poder' },
      { id: 'ram', name: 'Memorias RAM' },
      { id: 'almacenamiento', name: 'Discos y SSD' },
      { id: 'gabinetes', name: 'Gabinetes' },
    ],
  },
  {
    id: 'perifericos',
    name: 'Periféricos',
    sub: [
      { id: 'mouse', name: 'Mouses' },
      { id: 'teclados', name: 'Teclados' },
      { id: 'auriculares', name: 'Auriculares' },
      { id: 'microfonos', name: 'Micrófonos' },
    ],
  },
  {
    id: 'monitores',
    name: 'Monitores',
    sub: [],
  },
];

const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [ratings, setRatings] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortOrder, setSortOrder] = useState('relevantes');
  const [reloadToken, setReloadToken] = useState(0);

  const { categoryId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = (searchParams.get('search') || '').trim();
  const subCategory = searchParams.get('sub');
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProducts();
        if (!cancelled) setProducts(data);
      } catch (err) {
        if (!cancelled) setError(formatFirebaseError(err));
      } finally {
        if (!cancelled) setLoading(false);
      }

      // Las reseñas son opcionales: si fallan, el catálogo igual se muestra.
      try {
        const reviews = await getAllReviews();
        if (!cancelled) setRatings(buildRatingMap(reviews));
      } catch (err) {
        console.warn('No se pudieron cargar las reseñas:', err);
      }
    };

    fetchProducts();
    return () => { cancelled = true; };
  }, [reloadToken]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (categoryId) {
      filtered = filtered.filter((p) => p.category === categoryId);
    }

    if (subCategory) {
      filtered = filtered.filter((p) => p.subcategory === subCategory);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        (p.subcategory || '').toLowerCase().includes(term)
      );
    }

    if (sortOrder === 'menor-precio') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'mayor-precio') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'mejor-puntuados') {
      filtered.sort((a, b) => {
        const ratingA = ratings[a.id]?.value || 0;
        const ratingB = ratings[b.id]?.value || 0;
        if (ratingB !== ratingA) return ratingB - ratingA;

        const countA = ratings[a.id]?.count || 0;
        const countB = ratings[b.id]?.count || 0;
        if (countB !== countA) return countB - countA;

        return a.title.localeCompare(b.title, 'es');
      });
    } else {
      filtered.sort((a, b) => a.title.localeCompare(b.title, 'es'));
    }

    return filtered;
  }, [products, categoryId, subCategory, searchTerm, sortOrder, ratings]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const indexOfFirstItem = (safePage - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfFirstItem + PRODUCTS_PER_PAGE);

  const goToPage = (page) => {
    const nextParams = new URLSearchParams(searchParams);
    if (page <= 1) {
      nextParams.delete('page');
    } else {
      nextParams.set('page', String(page));
    }
    setSearchParams(nextParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  let title = 'Todos los productos';
  if (subCategory) {
    const cat = categories.find((c) => c.id === categoryId);
    const sub = cat?.sub?.find((s) => s.id === subCategory);
    title = sub ? sub.name : subCategory;
  } else if (categoryId) {
    const cat = categories.find((c) => c.id === categoryId);
    title = cat ? cat.name : categoryId;
  } else if (searchTerm) {
    title = `Búsqueda: "${searchTerm}"`;
  }

  return (
    <Container fluid className="px-0">
      <Seo
        title={title}
        description={
          searchTerm
            ? `Resultados de búsqueda para "${searchTerm}" en el catálogo de PC-Tienda.`
            : `Explorá ${title.toLowerCase()} en el catálogo de hardware y periféricos de PC-Tienda.`
        }
      />
      <CatalogLayout>
        {/* Sidebar de Filtros */}
        <Sidebar>
          <SidebarTitle>
            <FaChevronDown size={14} color="var(--btn-primary)" />
            Categorías
          </SidebarTitle>
          <SidebarList>
            <li>
              <SidebarLink
                as={Link}
                to="/productos"
                $active={!categoryId && !subCategory}
              >
                <FaChevronRight size={10} />
                Todos los productos
              </SidebarLink>
            </li>

            {categories.map((cat) => {
              const isCatActive = categoryId === cat.id;

              return (
                <SidebarItemGroup key={cat.id}>
                  <SidebarLink
                    as={Link}
                    to={`/categoria/${cat.id}`}
                    $active={isCatActive && !subCategory}
                  >
                    <FaChevronRight size={10} />
                    {cat.name}
                  </SidebarLink>

                  {isCatActive && cat.sub.length > 0 && (
                    <SidebarSubList>
                      {cat.sub.map((subItem) => (
                        <li key={subItem.id}>
                          <SidebarSubLink
                            to={`/categoria/${cat.id}?sub=${subItem.id}`}
                            $active={subCategory === subItem.id}
                          >
                            - {subItem.name}
                          </SidebarSubLink>
                        </li>
                      ))}
                    </SidebarSubList>
                  )}
                </SidebarItemGroup>
              );
            })}
          </SidebarList>
        </Sidebar>

        {/* Contenido Principal */}
        <CatalogMain>
          <CatalogHeader>
            <h2>{title}</h2>

            <SortWrapper>
              <Form.Label htmlFor="sort" className="mb-0">Ordenar por</Form.Label>
              <Form.Select
                id="sort"
                value={sortOrder}
                onChange={(e) => {
                  setSortOrder(e.target.value);
                  if (searchParams.has('page')) {
                    const nextParams = new URLSearchParams(searchParams);
                    nextParams.delete('page');
                    setSearchParams(nextParams);
                  }
                }}
                style={{ width: 'auto' }}
              >
                <option value="relevantes">Más relevantes</option>
                <option value="mejor-puntuados">Mejor puntuados</option>
                <option value="menor-precio">Menor precio</option>
                <option value="mayor-precio">Mayor precio</option>
              </Form.Select>
            </SortWrapper>
          </CatalogHeader>

          {loading ? (
            <Spinner center size={40} label="Cargando productos..." />
          ) : error ? (
            <ErrorState>
              <p>{error}</p>
              <Button variant="primary" onClick={() => setReloadToken((n) => n + 1)}>
                Reintentar
              </Button>
            </ErrorState>
          ) : filteredProducts.length === 0 ? (
            <EmptyState>
              <p>
                {searchTerm
                  ? `No se encontraron productos para "${searchTerm}".`
                  : 'No se encontraron productos en esta categoría.'}
              </p>
              {searchTerm && (
                <Button as={Link} to="/productos" variant="primary" className="mt-3">
                  Ver todo el catálogo
                </Button>
              )}
            </EmptyState>
          ) : (
            <>
              <ResultsCount>
                Mostrando {indexOfFirstItem + 1}–{Math.min(indexOfFirstItem + PRODUCTS_PER_PAGE, filteredProducts.length)} de {filteredProducts.length} productos
              </ResultsCount>

              <Row xs={1} sm={2} xl={3} className="g-3">
                {currentProducts.map((product) => (
                  <Col key={product.id}>
                    <Item product={product} rating={ratings[product.id]} />
                  </Col>
                ))}
              </Row>

              {totalPages > 1 && (
                <Pagination className="justify-content-center mt-3">
                  <Pagination.Item
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage === 1}
                    aria-label="Página anterior"
                  >
                    Anterior
                  </Pagination.Item>
                  {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <Pagination.Item
                      key={page}
                      active={page === safePage}
                      onClick={() => goToPage(page)}
                    >
                      {page}
                    </Pagination.Item>
                  ))}
                  <Pagination.Item
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage === totalPages}
                    aria-label="Página siguiente"
                  >
                    Siguiente
                  </Pagination.Item>
                </Pagination>
              )}
            </>
          )}
        </CatalogMain>
      </CatalogLayout>
    </Container>
  );
};

export default ItemListContainer;
