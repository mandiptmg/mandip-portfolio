import { Check } from 'lucide-react';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import { cn } from '@/utils/helpers';
import pricing from '@/data/pricing.json';

export default function Pricing() {
  return (
    <section id="pricing" className="section-y bg-white dark:bg-[#151515]" aria-label={pricing.title}>
      <div className="container-x">
        <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} intro={pricing.intro} />

        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {pricing.packages.map((pkg, i) => (
            <li key={pkg.id}>
              <Reveal delay={i * 0.08} className="h-full">
                <article
                  className={cn(
                    'relative flex h-full flex-col p-8 transition-transform duration-500 hover:-translate-y-1.5',
                    pkg.featured
                      ? 'bg-ink text-white shadow-2xl dark:bg-accent dark:text-ink'
                      : 'border border-ink/10 bg-paper dark:border-white/10 dark:bg-ink'
                  )}
                >
                  {pkg.featured && (
                    <span className="absolute -top-3 left-8 bg-accent px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ink dark:bg-ink dark:text-accent">
                      Most popular
                    </span>
                  )}
                  <h3 className={cn('min-h-[3.5rem] text-xl', pkg.featured && '!text-white dark:!text-ink')}>{pkg.name}</h3>
                  <p className="mt-5 font-heading text-4xl">
                    {pkg.price}
                  </p>
                  <p className={cn('mt-1 text-xs uppercase tracking-[0.16em]', pkg.featured ? 'text-white/55 dark:text-ink/60' : 'text-muted dark:text-white/45')}>
                    {pkg.unit}
                  </p>
                  <p className={cn('mt-5 text-sm leading-relaxed', pkg.featured ? 'text-white/70 dark:text-ink/75' : 'text-muted dark:text-white/60')}>
                    {pkg.description}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          size={16}
                          strokeWidth={2}
                          className={cn('mt-0.5 shrink-0', pkg.featured ? 'text-accent dark:text-ink' : 'text-accent-dark dark:text-accent')}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    to={`/contact?package=${pkg.id}`}
                    variant={pkg.featured ? 'primary' : 'outlineAdaptive'}
                    className={cn('mt-8 w-full', pkg.featured && 'dark:bg-ink dark:text-white dark:hover:bg-charcoal')}
                  >
                    {pricing.ctaLabel}
                  </Button>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        {pricing.note && <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted dark:text-white/50">{pricing.note}</p>}
      </div>
    </section>
  );
}
