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
        description="Learn more about Mandip Tamang, a front-end and full-stack developer specializing in React and TypeScript web applications, websites, performance and accessibility projects."
      
      />
      <PageBanner eyebrow={about.eyebrow} title={about.title} />
      <About showHeading={false} />
      <WhyChooseMe />
      <Testimonials />
    </>
  );
}
