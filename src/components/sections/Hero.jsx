import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Button from '@/components/common/Button';
import hero from '@/data/hero.json';

const ease = [0.22, 1, 0.36, 1];

// "Capturing Spaces. Creating Perspectives." -> ["Capturing Spaces.", "Creating Perspectives."]
const titleLines = hero.title.split(/(?<=\.)\s+/);

export default function Hero() {
  const scrollDown = () => {
    const next = document.getElementById('featured-work');
    if (next) next.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-white" aria-label="Introduction">
      <div className="absolute inset-0 -z-20 animate-kenburns will-change-transform">
        <img
          src={hero.backgroundImage}
          alt={hero.backgroundAlt}
          fetchpriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/15 to-black/75" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-transparent to-transparent" aria-hidden="true" />

      <div className="container-x pb-24 pt-32">
        <motion.p
          className="eyebrow mb-7 flex items-center gap-3 !text-accent"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          <span className="h-px w-10 bg-current" aria-hidden="true" />
          {hero.eyebrow}
        </motion.p>

        <h1 className="max-w-4xl text-[2.9rem] font-medium leading-[1.04] !text-white sm:text-7xl lg:text-[5.5rem]">
          {titleLines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-2">
              <motion.span
                className={`block ${i > 0 ? 'italic text-accent-light' : ''}`}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.18, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease }}
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease }}
        >
          <Button to={hero.primaryButton.link} size="lg">
            {hero.primaryButton.label}
          </Button>
          <Button to={hero.secondaryButton.link} variant="outline" size="lg">
            {hero.secondaryButton.label}
          </Button>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={scrollDown}
        aria-label="Scroll down to featured work"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/70 transition hover:text-accent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-luxe">{hero.scrollLabel}</span>
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-current pt-2" aria-hidden="true">
          <span className="h-1.5 w-1 animate-scrollDot rounded-full bg-current" />
        </span>
        <ChevronDown size={14} aria-hidden="true" />
      </motion.button>
    </section>
  );
}
