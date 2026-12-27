import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Button from '@/components/common/Button';
import SocialLinks from '@/components/common/SocialLinks';
import hero from '@/data/hero.json';
import siteConfig from '@/data/siteConfig.json';

const ease = [0.22, 1, 0.36, 1];
const titleLines = hero.title.split(/(?<=\.)\s+/);
const { availability } = siteConfig.contact;

const gridStyle = {
  backgroundImage:
    'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
  backgroundSize: '56px 56px',
  maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
  WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
};

const codeLines = [
  { key: 'name', value: `'${siteConfig.name}'` },
  { key: 'role', value: "'Front-End/Full-Stack Developer'" },
  { key: 'location', value: "'Dubai, UAE'" },
  { key: 'stack', value: "['React', 'Laravel']" },
  { key: 'focus', value: "['Performance', 'A11y']" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  const scrollDown = () => {
    const behavior = reduceMotion ? 'auto' : 'smooth';
    const next = document.getElementById('featured-work');
    if (next) next.scrollIntoView({ behavior });
    else window.scrollTo({ top: window.innerHeight, behavior });
  };

  return (
    <section
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-white"
      aria-label="Introduction"
    >
      <div className="absolute inset-0 -z-10" style={gridStyle} aria-hidden="true" />
      <div
        className="absolute -right-32 top-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-x grid items-center gap-14 pb-28 pt-32 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          {availability && (
            <motion.p
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80"
              {...fadeUp(0.1)}
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
              {availability}
            </motion.p>
          )}

          <motion.p className="eyebrow mb-5 !text-accent" {...fadeUp(0.2)}>
            {hero.eyebrow}
          </motion.p>

          <h1 className="text-[2.6rem] font-medium leading-[1.08] !text-white sm:text-6xl xl:text-7xl">
            {titleLines.map((line, i) => (
              <motion.span
                key={line}
                className={`block ${i > 0 ? 'italic text-accent-light' : ''}`}
                {...fadeUp(0.3 + i * 0.15)}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
            {...fadeUp(0.6)}
          >
            {hero.subtitle}
          </motion.p>

          <motion.ul className="mt-6 flex max-w-xl flex-wrap gap-2" aria-label="Tech stack" {...fadeUp(0.7)}>
            {hero.techStack.map((tech) => (
              <li key={tech} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                {tech}
              </li>
            ))}
          </motion.ul>

          <motion.div className="mt-9 flex flex-col gap-4 sm:flex-row" {...fadeUp(0.8)}>
            <Button to={hero.primaryButton.link} size="lg">
              {hero.primaryButton.label}
            </Button>
            <Button to={hero.secondaryButton.link} variant="outline" size="lg">
              {hero.secondaryButton.label}
            </Button>
          </motion.div>

          <motion.div {...fadeUp(0.9)}>
            <SocialLinks className="mt-8 text-white" />
          </motion.div>
        </div>

        <motion.div
          className="hidden overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur lg:block"
          aria-hidden="true"
          {...fadeUp(0.6)}
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 font-mono text-xs text-white/50">developer.ts</span>
          </div>
          <div className="p-6 font-mono text-sm leading-8">
            <p>
              <span className="text-accent">const</span> developer = {'{'}
            </p>
            {codeLines.map(({ key, value }) => (
              <p key={key} className="pl-5">
                <span className="text-white/60">{key}:</span>{' '}
                <span className="text-accent-light">{value}</span>,
              </p>
            ))}
            <p>{'};'}</p>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={scrollDown}
        aria-label={`${hero.scrollLabel} down to featured work`}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/60 transition hover:text-accent sm:flex"
      >
        <span className="text-[10px] uppercase tracking-luxe">{hero.scrollLabel}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
    </section>
  );
}