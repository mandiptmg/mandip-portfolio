import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, MapPin } from 'lucide-react';
import LazyImage from '@/components/common/LazyImage';

// Touch devices have no hover, so reveal the overlay by default there.
const touchVisible = '[@media(hover:none)]:opacity-100';

export default function ProjectCard({ project, index = 0, onZoom }) {
  return (
    <motion.article
      className="group relative mb-5 break-inside-avoid overflow-hidden bg-ink"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/portfolio/${project.slug}`} className="block" aria-label={`View project: ${project.title}, ${project.location}`}>
        <LazyImage
          src={project.image}
          alt={project.imageAlt || project.title}
          width={project.width}
          height={project.height}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          imgClassName="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
        />
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 ${touchVisible}`}
        >
          <p className="mb-1 text-[10px] font-medium uppercase tracking-luxe text-accent">{project.category}</p>
          <h3 className="font-heading text-2xl !text-white">{project.title}</h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-white/70">
            <MapPin size={14} aria-hidden="true" />
            {project.location}
          </p>
        </div>
        <span
          className={`absolute bottom-6 right-6 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-accent text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 ${touchVisible} [@media(hover:none)]:translate-y-0`}
          aria-hidden="true"
        >
          <ArrowUpRight size={18} />
        </span>
      </Link>

      {onZoom && (
        <button
          type="button"
          onClick={() => onZoom(index)}
          aria-label={`Open ${project.title} in full-screen viewer`}
          className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur transition duration-300 hover:bg-accent hover:text-ink focus-visible:opacity-100 group-hover:opacity-100 ${touchVisible}`}
        >
          <Maximize2 size={16} aria-hidden="true" />
        </button>
      )}
    </motion.article>
  );
}
