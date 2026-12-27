import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import LazyImage from "@/components/common/LazyImage";

// Touch devices have no hover, so reveal the overlay by default there.
const touchVisible = "[@media(hover:none)]:opacity-100";

const SCROLL_SPEED = 250; // pixels per second (higher = faster)

export default function ProjectCard({
  project,
  index = 0,
  onZoom,
  ratio = "4 / 3",
}) {
  const viewportRef = useRef(null);
  const contentRef = useRef(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [active, setActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Re-measure when the image loads or the card is resized.
  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    const observer = new ResizeObserver(() => {
      setScrollDistance(
        Math.max(0, content.offsetHeight - viewport.clientHeight)
      );
    });
    observer.observe(viewport);
    observer.observe(content);

    return () => observer.disconnect();
  }, []);

  const isScrolling = active && !shouldReduceMotion;
  const duration = Math.min(15, Math.max(2, scrollDistance / SCROLL_SPEED));

  return (
    <motion.article
      className="group relative mb-5 break-inside-avoid overflow-hidden bg-ink"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setActive(true)}
      onBlur={() => setActive(false)}
    >
      <a
        href={project.website}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.title} website`}
        className="block"
      >
        <div
          ref={viewportRef}
          className="relative overflow-hidden"
          style={{ aspectRatio: ratio }}
        >
          <div
            ref={contentRef}
            className="absolute inset-x-0 top-0 will-change-transform"
            style={{
              transform: `translate3d(0, ${isScrolling ? -scrollDistance : 0}px, 0)`,
              transitionProperty: "transform",
              transitionDuration: `${isScrolling ? duration : 1}s`,
              transitionTimingFunction: isScrolling
                ? "cubic-bezier(0.45, 0.05, 0.55, 0.95)"
                : "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <LazyImage
              src={project.image}
              alt={project.title}
              width={project.width}
              height={project.height}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
              imgClassName="block h-auto w-full"
            />
          </div>

          {/* Only shades the bottom, so the page stays visible while scrolling */}
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 flex h-1/2 flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 ${touchVisible}`}
          >
            <p className="mb-1 text-[10px] font-medium uppercase tracking-luxe text-accent">
              {project.category}
            </p>
            <h3 className="pr-14 font-heading text-2xl !text-white">
              {project.title}
            </h3>
          </div>

          <span
            className={`absolute bottom-6 right-6 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-accent text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 ${touchVisible} [@media(hover:none)]:translate-y-0`}
            aria-hidden="true"
          >
            <ArrowUpRight size={18} />
          </span>
        </div>
      </a>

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