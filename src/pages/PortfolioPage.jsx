import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import SEO from '@/components/common/SEO';
import PageBanner from '@/components/common/PageBanner';
import CategoryFilter from '@/components/portfolio/CategoryFilter';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import Button from '@/components/common/Button';
import portfolio from '@/data/portfolio.json';

export default function PortfolioPage() {
  const [params, setParams] = useSearchParams();

  // Only offer categories that actually contain projects.
  const categories = useMemo(
    () => portfolio.categories.filter((c) => c === 'All' || portfolio.projects.some((p) => p.category === c)),
    []
  );
  const counts = useMemo(
    () =>
      Object.fromEntries(
        categories.map((c) => [c, c === 'All' ? portfolio.projects.length : portfolio.projects.filter((p) => p.category === c).length])
      ),
    [categories]
  );

  const requested = params.get('category');
  const active = categories.includes(requested) ? requested : 'All';

  const filtered = useMemo(
    () => (active === 'All' ? portfolio.projects : portfolio.projects.filter((p) => p.category === active)),
    [active]
  );

  const changeCategory = (category) => setParams(category === 'All' ? {} : { category }, { replace: true, preventScrollReset: true });

  return (
    <>
     
      <SEO
  title="Projects"
  path="/portfolio"
  description="Front-end and full-stack work by Mandip Tamang: web applications, websites, performance and accessibility projects using React and TypeScript."
/>
      <PageBanner eyebrow={portfolio.eyebrow} title={portfolio.title} intro={portfolio.intro} />

      <section className="section-y" aria-label="Project gallery">
        <div className="container-x">
          <CategoryFilter categories={categories} active={active} onChange={changeCategory} counts={counts} />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <PortfolioGrid projects={filtered} />
            </motion.div>
          </AnimatePresence>

          <p className="sr-only" role="status" aria-live="polite">
            Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'} in {active}
          </p>

          <div className="mt-14 text-center">
            <Button to="/contact" size="lg">
             Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
