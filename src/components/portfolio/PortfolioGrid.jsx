import { lazy, Suspense, useMemo, useState } from 'react';
import ProjectCard from './ProjectCard';

const LightboxViewer = lazy(() => import('./LightboxViewer'));

// Card shapes (width / height), repeated to create the Pinterest look.
const RATIOS = ['3 / 4', '1 / 1', '4 / 5', '4 / 3', '2 / 3', '5 / 4'];

/** Masonry grid of projects with a full-screen lightbox over the cover images. */
export default function PortfolioGrid({ projects }) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const slides = useMemo(
    () =>
      projects.map((project) => ({
        src: project.image,
        alt: project.title,
        title: project.title,
        description: project.description,
      })),
    [projects]
  );

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            ratio={RATIOS[i % RATIOS.length]}
            onZoom={setLightboxIndex}
          />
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