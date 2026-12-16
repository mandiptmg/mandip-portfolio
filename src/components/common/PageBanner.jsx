import { motion } from 'framer-motion';
import hero from '@/data/hero.json';

/** Dark editorial banner at the top of inner pages (also sits behind the transparent header). */
export default function PageBanner({ eyebrow, title, intro, image = hero.backgroundImage, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-16 pt-36 text-white sm:pb-24 sm:pt-44">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" aria-hidden="true" />
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <p className="eyebrow mb-5 flex items-center gap-3 !text-accent">
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="text-5xl leading-[1.05] !text-white sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  );
}
