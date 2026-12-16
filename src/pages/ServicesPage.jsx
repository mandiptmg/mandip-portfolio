import SEO from '@/components/common/SEO';
import PageBanner from '@/components/common/PageBanner';
import Services from '@/components/sections/Services';
import WhyChooseMe from '@/components/sections/WhyChooseMe';
import Pricing from '@/components/sections/Pricing';
import services from '@/data/services.json';

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Services"
        path="/services"
        description="Real estate, architectural and interior photography, property videography, drone photography and virtual tours."
      />
      <PageBanner eyebrow={services.eyebrow} title={services.title} intro={services.intro} />
      <Services showHeading={false} />
      <WhyChooseMe />
      <Pricing />
    </>
  );
}
