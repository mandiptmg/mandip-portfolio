import { Helmet } from 'react-helmet-async';
import siteConfig from '@/data/siteConfig.json';
import { absoluteUrl } from '@/utils/helpers';

export default function SEO({ title, description, path = '/', image, noindex = false, jsonLd }) {
  const { seo, url } = siteConfig;
  const fullTitle = title ? seo.titleTemplate.replace('%s', title) : seo.title;
  const desc = description || seo.description;
  const canonical = absoluteUrl(url, path);
  const ogImage = absoluteUrl(url, image || seo.ogImage);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="keywords" content={seo.keywords} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
