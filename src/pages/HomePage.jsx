import SEO from '@/components/common/SEO';
import Hero from '@/components/sections/Hero';
import FeaturedWork from '@/components/sections/FeaturedWork';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import WhyChooseMe from '@/components/sections/WhyChooseMe';
import Testimonials from '@/components/sections/Testimonials';
import Pricing from '@/components/sections/Pricing';
import Contact from '@/components/sections/Contact';
import siteConfig from '@/data/siteConfig.json';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.name,
  description: siteConfig.seo.description,
  url: siteConfig.url,
  image: `${siteConfig.url}${siteConfig.seo.ogImage}`,
  telephone: siteConfig.contact.phoneRaw,
  email: siteConfig.contact.email,
  address: { '@type': 'PostalAddress', streetAddress: siteConfig.contact.address },
  sameAs: siteConfig.social.map((s) => s.url),
};

export default function HomePage() {
  return (
    <>
      <SEO path="/" jsonLd={jsonLd} />
      <Hero />
      <FeaturedWork />
      <About />
      <Services />
      <WhyChooseMe />
      <Testimonials />
      <Pricing />
      <Contact />
    </>
  );
}
