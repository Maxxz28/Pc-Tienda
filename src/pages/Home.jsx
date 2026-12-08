import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Button } from 'react-bootstrap';
import {
  FaTruck,
  FaShieldAlt,
  FaHeadset,
  FaChevronLeft,
  FaChevronRight,
  FaDesktop,
  FaMicrochip,
  FaMouse,
  FaEnvelope,
} from 'react-icons/fa';
import Item from '../components/Item/Item';
import Spinner from '../components/Spinner/Spinner';
import Seo from '../components/Seo/Seo';
import { getProducts } from '../services/products';
import { pickFeaturedProducts } from '../utils/featured';
import { formatFirebaseError } from '../utils/firebaseErrors';
import Swal from 'sweetalert2';
import {
  HomeContainer,
  SliderSection,
  SliderContentWrapper,
  Slide,
  SlideContent,
  SlideTag,
  SlideImage,
  SliderBtn,
  SliderDots,
  Dot,
  SectionTitleRow,
  ViewAllLink,
  CategoryCard,
  CategoryIcon,
  FeatureCard,
  FeatureIcon,
  NewsletterSection,
  NewsletterContent,
  NewsletterIcon,
  NewsletterForm,
} from './Home.styles';

const slides = [
  {
    id: 1,
    tag: 'Envío a todo el país',
    title: 'Equipa tu Setup',
    subtitle: 'Encuentra los mejores periféricos y componentes de hardware al mejor precio. Calidad garantizada.',
    image: '/img/perifericos/auriculares/1.webp',
    link: '/productos',
    btnText: 'Ver Catálogo',
  },
  {
    id: 2,
    tag: 'Hasta 12 cuotas sin interés',
    title: 'Mes Gamer: 20% OFF',
    subtitle: 'Aprovecha descuentos exclusivos en toda la línea de monitores de alta tasa de refresco.',
    image: '/img/monitor/1.jpg',
    link: '/categoria/monitores',
    btnText: 'Ver Monitores',
  },
  {
    id: 3,
    tag: 'Asesoramiento personalizado',
    title: 'Potencia Extrema',
    subtitle: 'Actualiza tu PC con los últimos SSD NVMe y memorias RAM de alto rendimiento.',
    image: '/img/componentes/disco/1.jpg',
    link: '/categoria/componentes',
    btnText: 'Actualizar PC',
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [featuredError, setFeaturedError] = useState(null);

  useEffect(() => {
    // Slider timer
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    // Destacados desde Firestore
    let cancelled = false;
    const fetchFeatured = async () => {
      try {
        const data = await getProducts();
        if (!cancelled) setFeaturedProducts(pickFeaturedProducts(data, 4));
      } catch (error) {
        if (!cancelled) setFeaturedError(formatFirebaseError(error));
      } finally {
        if (!cancelled) setFeaturedLoading(false);
      }
    };

    fetchFeatured();

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  const nextSlide = () => {
    setCurrentSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? slides.length - 1 : currentSlide - 1);
  };

  return (
    <HomeContainer>
      <Seo
        title="Inicio"
        description="PC-Tienda: hardware, periféricos y monitores con envío a todo el país. Armá tu setup con los mejores precios."
      />

      {/* Slider Section */}
      <SliderSection aria-roledescription="carrusel">
        <SliderBtn $side="left" onClick={prevSlide} aria-label="Slide anterior">
          <FaChevronLeft size={22} />
        </SliderBtn>

        <SliderContentWrapper>
          {slides.map((slide, index) => (
            <Slide key={slide.id} $active={index === currentSlide} aria-hidden={index !== currentSlide}>
              <SlideContent>
                <SlideTag>{slide.tag}</SlideTag>
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>
                <Button
                  as={Link}
                  to={slide.link}
                  variant="primary"
                  size="lg"
                  tabIndex={index === currentSlide ? 0 : -1}
                >
                  {slide.btnText}
                </Button>
              </SlideContent>
              <SlideImage>
                <img src={slide.image} alt={slide.title} />
              </SlideImage>
            </Slide>
          ))}
        </SliderContentWrapper>

        <SliderBtn $side="right" onClick={nextSlide} aria-label="Slide siguiente">
          <FaChevronRight size={22} />
        </SliderBtn>

        <SliderDots>
          {slides.map((_, index) => (
            <Dot
              key={index}
              $active={index === currentSlide}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </SliderDots>
      </SliderSection>

      {/* Categorías Visuales */}
      <section>
        <SectionTitleRow>
          <h2>Explora por Categoría</h2>
        </SectionTitleRow>
        <Row xs={1} md={3} className="g-4">
          <Col>
            <CategoryCard as={Link} to="/categoria/perifericos">
              <CategoryIcon><FaMouse size={44} /></CategoryIcon>
              <h3>Periféricos</h3>
              <p>Mouses, Teclados y Auriculares</p>
            </CategoryCard>
          </Col>
          <Col>
            <CategoryCard as={Link} to="/categoria/componentes">
              <CategoryIcon><FaMicrochip size={44} /></CategoryIcon>
              <h3>Componentes</h3>
              <p>Arma la PC de tus sueños</p>
            </CategoryCard>
          </Col>
          <Col>
            <CategoryCard as={Link} to="/categoria/monitores">
              <CategoryIcon><FaDesktop size={44} /></CategoryIcon>
              <h3>Monitores</h3>
              <p>Alta tasa de refresco y 4K</p>
            </CategoryCard>
          </Col>
        </Row>
      </section>

      {/* Productos Destacados */}
      <section>
        <SectionTitleRow>
          <h2>Productos Destacados</h2>
          <ViewAllLink as={Link} to="/productos">Ver todo el catálogo →</ViewAllLink>
        </SectionTitleRow>

        {featuredLoading ? (
          <Spinner center label="Cargando destacados..." />
        ) : featuredError ? (
          <p className="text-center mb-0" style={{ color: 'var(--btn-danger)' }}>{featuredError}</p>
        ) : featuredProducts.length === 0 ? (
          <p className="text-center mb-0" style={{ color: 'var(--text-muted)' }}>
            Todavía no hay productos cargados en el catálogo.
          </p>
        ) : (
          <Row xs={1} sm={2} lg={4} className="g-4">
            {featuredProducts.map((product) => (
              <Col key={product.id}>
                <Item product={product} />
              </Col>
            ))}
          </Row>
        )}
      </section>

      {/* Características / Beneficios */}
      <Row xs={1} md={3} className="g-4">
        <Col>
          <FeatureCard>
            <FeatureIcon><FaTruck size={42} /></FeatureIcon>
            <h3>Envío a todo el país</h3>
            <p>Despachamos tu compra en el día a cualquier parte de Argentina.</p>
          </FeatureCard>
        </Col>
        <Col>
          <FeatureCard>
            <FeatureIcon><FaShieldAlt size={42} /></FeatureIcon>
            <h3>Compra Segura</h3>
            <p>Tus datos están protegidos y todos los productos tienen garantía.</p>
          </FeatureCard>
        </Col>
        <Col>
          <FeatureCard>
            <FeatureIcon><FaHeadset size={42} /></FeatureIcon>
            <h3>Soporte 24/7</h3>
            <p>Atención personalizada para ayudarte a armar tu PC ideal.</p>
          </FeatureCard>
        </Col>
      </Row>

      {/* Banner Promocional / Newsletter */}
      <NewsletterSection>
        <NewsletterContent>
          <NewsletterIcon><FaEnvelope size={36} /></NewsletterIcon>
          <h2>Únete a nuestro Boletín</h2>
          <p>Recibe cupones de descuento, noticias de hardware y promociones exclusivas antes que nadie.</p>
          <NewsletterForm
            onSubmit={(e) => {
              e.preventDefault();

              const emailInput = e.target.elements[0].value;
              const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers')) || [];

              if (subscribers.includes(emailInput)) {
                Swal.fire({
                  icon: 'info',
                  title: '¡Ya estás suscrito!',
                  text: 'Este correo ya se encuentra en nuestra lista de novedades.',
                  background: 'var(--card-bg)',
                  color: 'var(--text-color)',
                  confirmButtonColor: 'var(--btn-primary)',
                });
              } else {
                subscribers.push(emailInput);
                localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));

                Swal.fire({
                  icon: 'success',
                  title: '¡Suscrito con éxito!',
                  text: 'A partir de ahora recibirás nuestras mejores ofertas.',
                  background: 'var(--card-bg)',
                  color: 'var(--text-color)',
                  confirmButtonColor: 'var(--btn-primary)',
                });
                e.target.reset();
              }
            }}
          >
            <input type="email" placeholder="Tu correo electrónico..." required aria-label="Correo electrónico" />
            <Button type="submit" variant="primary">Suscribirme</Button>
          </NewsletterForm>
        </NewsletterContent>
      </NewsletterSection>
    </HomeContainer>
  );
};

export default Home;
