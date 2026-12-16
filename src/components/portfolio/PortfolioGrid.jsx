import { lazy, Suspense, useMemo, useState } from 'react';
import ProjectCard from './ProjectCard';

const LightboxViewer = lazy(() => import('./LightboxViewer'));

/** Masonry grid of projects with a full-screen lightbox over the cover images. */
export default function PortfolioGrid({ projects }) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const slides = useMemo(
    () =>
      projects.map((p) => ({
        src: p.image,
        alt: p.imageAlt || p.title,
        width: p.width,
        height: p.height,
        title: `${p.title} · ${p.location}`,
        description: p.description,
      })),
    [projects]
  );

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onZoom={setLightboxIndex} />
        ))}
      </div>

      <Suspense fallback={null}>
        {lightboxIndex >= 0 && (
          <LightboxViewer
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
