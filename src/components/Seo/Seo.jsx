import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'PC-Tienda';
const DEFAULT_DESCRIPTION =
  'Catálogo de hardware, periféricos y monitores con carrito de compras y panel de administración.';

const Seo = ({ title, description = DEFAULT_DESCRIPTION }) => {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Hardware y Periféricos`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
};

export default Seo;
