import { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/helpers';

/**
 * Lazy-loading image with a soft fade-in and a neutral placeholder.
 * Pass `width`/`height` (natural pixel size) to reserve space and avoid layout shift.
 */
export default function LazyImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className,
  imgClassName,
}) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    // Cached images can finish before React attaches onLoad.
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <div className={cn('relative overflow-hidden bg-charcoal/10 dark:bg-white/5', className)}>
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchpriority={priority ? 'high' : undefined}
        onLoad={() => setLoaded(true)}
        className={cn('transition-opacity duration-700', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
      />
    </div>
  );
}
