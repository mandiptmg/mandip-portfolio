import SEO from '@/components/common/SEO';
import PageBanner from '@/components/common/PageBanner';
import About from '@/components/sections/About';
import WhyChooseMe from '@/components/sections/WhyChooseMe';
import Testimonials from '@/components/sections/Testimonials';
import about from '@/data/about.json';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About"
        path="/about"
        description="Meet Karim Haddad, a Dubai-based real estate photographer and cinematic videographer with over a decade of experience."
      />
      <PageBanner eyebrow={about.eyebrow} title={about.title} />
      <About showHeading={false} />
      <WhyChooseMe />
      <Testimonials />
    </>
  );
}
