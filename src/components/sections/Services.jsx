import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from '@/components/common/Icon';
import LazyImage from '@/components/common/LazyImage';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import services from '@/data/services.json';

export default function Services({ showHeading = true }) {
  return (
    <section id="services" className="section-y bg-white dark:bg-[#151515]" aria-label={services.title}>
      <div className="container-x">
        {showHeading && (
          <SectionHeading eyebrow={services.eyebrow} title={services.title} intro={services.intro} />
        )}

        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, i) => (
            <li key={item.id}>
              <Reveal delay={(i % 3) * 0.1} className="h-full">
                <article className="group flex h-full flex-col bg-paper dark:bg-ink">
                  <div className="relative">
                    <LazyImage
                      src={item.image}
                      alt={item.imageAlt}
                      width={1000}
                      height={700}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
                      className="aspect-[10/7]"
                      imgClassName="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />
                    <span className="absolute bottom-0 left-6 grid h-14 w-14 translate-y-1/2 place-items-center bg-accent text-ink shadow-lg">
                      <DynamicIcon name={item.icon} size={24} strokeWidth={1.5} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-8 pt-12">
                    <h3 className="text-2xl">{item.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted dark:text-white/60">{item.description}</p>
                    <Link
                      to={`/contact?service=${item.id}`}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent-dark dark:text-white dark:hover:text-accent"
                    >
                      {services.ctaLabel}
                      <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
