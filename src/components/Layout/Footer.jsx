import { FaUserAlt } from 'react-icons/fa';
import {
  FooterRoot,
  FooterContainer,
  FooterColumns,
  FooterColumn,
  TeamCards,
  TeamCard,
  TeamAvatar,
  FooterBottom,
} from './Footer.styles';

const Footer = () => {
  return (
    <FooterRoot>
      <FooterContainer fluid>
        <FooterColumns>
          <FooterColumn>
            <h3>PC-Tienda</h3>
            <p>Ofreciendo los mejores periféricos y componentes desde 2026. Calidad y rendimiento para tu setup.</p>
          </FooterColumn>

          <FooterColumn>
            <h3>Contacto</h3>
            <p>Dirección: Calle Falsa 123, Ciudad</p>
            <p>Email: maxpaz28220@gmail.com</p>
          </FooterColumn>

          <FooterColumn>
            <h3>Nuestro Equipo</h3>
            <TeamCards>
              <TeamCard>
                <TeamAvatar>
                  <FaUserAlt size={24} />
                </TeamAvatar>
                <div>
                  <h4>Paz Maximo</h4>
                  <p>CEO</p>
                </div>
              </TeamCard>
            </TeamCards>
          </FooterColumn>
        </FooterColumns>
        <FooterBottom>© 2026 PC-Tienda. Todos los derechos reservados.</FooterBottom>
      </FooterContainer>
    </FooterRoot>
  );
};

export default Footer;
