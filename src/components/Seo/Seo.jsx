import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'PC-Tienda';
export const SITE_URL = 'https://pc-tienda.vercel.app';
const DEFAULT_DESCRIPTION =
  'Catálogo de hardware, periféricos y monitores con carrito de compras y panel de administración.';

const absoluteUrl = (value) => {
  if (!value) return undefined;
  return value.startsWith('http') ? value : `${SITE_URL}${value}`;
};

const Seo = ({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  type = 'website',
  image,
  jsonLd,
}) => {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Hardware y Periféricos`;
  const url = path ? `${SITE_URL}${path}` : undefined;
  const imageUrl = absoluteUrl(image);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      {url && <link rel="canonical" href={url} />}
      {url && <meta property="og:url" content={url} />}
      {imageUrl && <meta property="og:image" content={imageUrl} />}
      {imageUrl && <meta name="twitter:card" content="summary_large_image" />}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};

export default Seo;
