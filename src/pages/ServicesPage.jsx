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
        description="Explore the services offered by Mandip Tamang, a front-end and full-stack developer specializing in React and TypeScript web applications, websites, performance and accessibility projects."
      />
      <PageBanner eyebrow={services.eyebrow} title={services.title} intro={services.intro} />
      <Services showHeading={false} />
      <WhyChooseMe />
      <Pricing />
    </>
  );
}
