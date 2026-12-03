import { Button, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaBoxOpen,
  FaEnvelope,
  FaHeadset,
  FaTruck,
  FaUserTie,
} from 'react-icons/fa';
import Seo from '../components/Seo/Seo';
import {
  AreaCard,
  AreaIcon,
  Avatar,
  CtaActions,
  CtaCard,
  EmailLink,
  Eyebrow,
  FounderCard,
  Role,
  SectionHeading,
  TeamHero,
  TeamPage,
} from './Equipo.styles';

const AREAS = [
  {
    icon: FaHeadset,
    title: 'Asesoramiento técnico',
    text: 'Te ayudamos a elegir componentes compatibles y a aprovechar tu presupuesto, sin vueltas.',
  },
  {
    icon: FaBoxOpen,
    title: 'Curaduría de productos',
    text: 'Seleccionamos cada periférico y componente antes de sumarlo al catálogo de la tienda.',
  },
  {
    icon: FaTruck,
    title: 'Logística y posventa',
    text: 'Embalamos con cuidado, despachamos rápido y te acompañamos si algo no sale como esperabas.',
  },
];

const Equipo = () => {
  return (
    <TeamPage>
      <Seo
        title="Nuestro Equipo"
        description="Conocé al equipo detrás de PC-Tienda: quiénes somos y cómo trabajamos para que armes tu setup con confianza."
      />

      <TeamHero>
        <Eyebrow>Nosotros</Eyebrow>
        <h1>Nuestro Equipo</h1>
        <p>
          Detrás de cada pedido hay un equipo que ama el hardware tanto como vos.
          Conocé quiénes somos y cómo trabajamos para que armar o mejorar tu PC sea simple.
        </p>
      </TeamHero>

      <section>
        <SectionHeading>Quién está detrás</SectionHeading>
        <FounderCard>
          <Avatar aria-hidden="true">
            <FaUserTie size={40} />
          </Avatar>
          <div>
            <h2>Paz Maximo</h2>
            <Role>Fundador &amp; CEO</Role>
            <p>
              Paz fundó PC-Tienda con una idea simple: que armar o mejorar una PC no sea un dolor
              de cabeza. Se encarga de la selección de productos, de los precios y de que cada
              pedido llegue como corresponde.
            </p>
            <EmailLink href="mailto:maxpaz28220@gmail.com">
              <FaEnvelope size={14} /> maxpaz28220@gmail.com
            </EmailLink>
          </div>
        </FounderCard>
      </section>

      <section>
        <SectionHeading>Las áreas que nos mueven</SectionHeading>
        <Row xs={1} md={3} className="g-4">
          {AREAS.map(({ icon: Icon, title, text }) => (
            <Col key={title}>
              <AreaCard>
                <AreaIcon aria-hidden="true">
                  <Icon size={26} />
                </AreaIcon>
                <h3>{title}</h3>
                <p>{text}</p>
              </AreaCard>
            </Col>
          ))}
        </Row>
      </section>

      <CtaCard>
        <div>
          <h2>¿Querés ver lo que hacemos?</h2>
          <p>Recorré el catálogo o escribinos si necesitás una mano con tu próximo upgrade.</p>
        </div>
        <CtaActions>
          <Button as={Link} to="/productos" variant="primary">
            Ver catálogo <FaArrowRight size={13} />
          </Button>
          <Button as={Link} to="/contacto" variant="outline-light">
            Contactanos
          </Button>
        </CtaActions>
      </CtaCard>
    </TeamPage>
  );
};

export default Equipo;
