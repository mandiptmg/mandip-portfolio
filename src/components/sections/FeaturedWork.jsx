import { ArrowRight } from 'lucide-react';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import portfolio from '@/data/portfolio.json';

/** Home-page teaser: the first few projects plus a link to the full portfolio. */
export default function FeaturedWork() {
  const featured = portfolio.projects.slice(0, portfolio.featuredCount);

  return (
    <section id="featured-work" className="section-y" aria-label={portfolio.title}>
      <div className="container-x">
        <SectionHeading eyebrow={portfolio.eyebrow} title={portfolio.title} intro={portfolio.intro} />
        <PortfolioGrid projects={featured} />
        <Reveal className="mt-12 text-center">
          <Button to="/portfolio" variant="outlineAdaptive" size="lg">
            View Full Portfolio
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
