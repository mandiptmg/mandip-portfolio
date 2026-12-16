import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Camera, MapPin } from 'lucide-react';
import SEO from '@/components/common/SEO';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import ProjectGallery from '@/components/portfolio/ProjectGallery';
import NotFoundPage from './NotFoundPage';
import portfolio from '@/data/portfolio.json';

const ease = [0.22, 1, 0.36, 1];

function NeighbourLink({ project, direction }) {
  const isNext = direction === 'next';
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className={`group relative flex min-h-[220px] flex-1 items-end overflow-hidden bg-ink p-8 text-white ${isNext ? 'text-right' : ''}`}
    >
      <img
        src={project.image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-[1200ms] group-hover:scale-105 group-hover:opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" aria-hidden="true" />
      <div className={`relative w-full ${isNext ? 'items-end' : 'items-start'} flex flex-col`}>
        <span className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-luxe text-accent">
          {!isNext && <ArrowLeft size={14} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />}
          {isNext ? 'Next project' : 'Previous project'}
          {isNext && <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />}
        </span>
        <span className="font-heading text-2xl sm:text-3xl">{project.title}</span>
      </div>
    </Link>
  );
}

export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const { projects } = portfolio;
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) return <NotFoundPage />;

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { icon: MapPin, label: 'Location', value: project.location },
    { icon: Camera, label: 'Category', value: project.category },
    { icon: Calendar, label: 'Year', value: String(project.year) },
  ];

  return (
    <>
      <SEO
        title={project.title}
        path={`/portfolio/${project.slug}`}
        description={`${project.title} — ${project.category} photography in ${project.location}. ${project.description}`}
        image={project.image}
      />

      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-ink text-white">
        <motion.img
          src={project.image}
          alt={project.imageAlt || project.title}
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/50" aria-hidden="true" />
        <div className="container-x pb-14 pt-40 sm:pb-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease }}>
            <Link
              to="/portfolio"
              className="mb-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-luxe text-white/70 transition hover:text-accent"
            >
              <ArrowLeft size={14} aria-hidden="true" /> All projects
            </Link>
            <p className="eyebrow mb-4 !text-accent">{project.category}</p>
            <h1 className="max-w-4xl text-5xl leading-[1.05] !text-white sm:text-6xl lg:text-7xl">{project.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">{project.description}</p>
          </motion.div>
        </div>
      </section>

      <section className="section-y" aria-label="Project details">
        <div className="container-x">
          <Reveal>
            <dl className="grid gap-6 border-y border-ink/15 py-8 dark:border-white/15 sm:grid-cols-3">
              {meta.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center border border-accent-dark/40 text-accent-dark dark:border-accent/40 dark:text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted dark:text-white/45">{label}</dt>
                    <dd className="mt-0.5 font-heading text-xl text-ink dark:text-white">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl">Project overview</h2>
              <p className="mt-5 text-base leading-relaxed text-muted dark:text-white/65 sm:text-lg">{project.overview}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl">Photography approach</h2>
              <p className="mt-5 text-base leading-relaxed text-muted dark:text-white/65 sm:text-lg">{project.approach}</p>
            </Reveal>
          </div>

          <div className="mt-20">
            <h2 className="sr-only">Project gallery</h2>
            <ProjectGallery project={project} />
          </div>

          <Reveal className="mt-10 text-center">
            <p className="font-heading text-2xl text-ink dark:text-white sm:text-3xl">Have a property like this?</p>
            <Button to="/contact" size="lg" className="mt-6">
              Book a Shoot
            </Button>
          </Reveal>
        </div>
      </section>

      <nav aria-label="More projects" className="flex flex-col sm:flex-row">
        <NeighbourLink project={prev} direction="prev" />
        <NeighbourLink project={next} direction="next" />
      </nav>
    </>
  );
}
