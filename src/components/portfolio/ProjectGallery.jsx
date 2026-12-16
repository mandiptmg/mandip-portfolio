import { lazy, Suspense, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import LazyImage from '@/components/common/LazyImage';

const LightboxViewer = lazy(() => import('./LightboxViewer'));

/** Responsive gallery for a single project; opens a full-screen lightbox with thumbnails. */
export default function ProjectGallery({ project }) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const images = useMemo(
    () => [
      { src: project.image, alt: project.imageAlt || project.title, width: project.width, height: project.height },
      ...project.gallery,
    ],
    [project]
  );

  const slides = useMemo(
    () => images.map((img) => ({ ...img, title: project.title, description: img.alt })),
    [images, project.title]
  );

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2">
        {images.map((img, i) => (
          <motion.button
            key={img.src}
            type="button"
            onClick={() => setLightboxIndex(i)}
            aria-label={`Open image ${i + 1} of ${images.length}: ${img.alt}`}
            className="group relative mb-5 block w-full break-inside-avoid overflow-hidden bg-ink text-left"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <LazyImage
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(min-width: 640px) 46vw, 92vw"
              imgClassName="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
            />
            <span className="absolute inset-0 grid place-items-center bg-black/0 transition duration-500 group-hover:bg-black/35">
              <span className="grid h-14 w-14 scale-75 place-items-center rounded-full bg-accent text-ink opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100 [@media(hover:none)]:hidden">
                <Maximize2 size={20} aria-hidden="true" />
              </span>
            </span>
          </motion.button>
        ))}
      </div>

      <Suspense fallback={null}>
        {lightboxIndex >= 0 && (
          <LightboxViewer
            thumbnails
            slides={slides}
            index={lightboxIndex}
            onView={setLightboxIndex}
            onClose={() => setLightboxIndex(-1)}
          />
        )}
      </Suspense>
    </>
  );
}
