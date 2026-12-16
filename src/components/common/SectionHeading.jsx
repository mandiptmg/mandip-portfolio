import Reveal from './Reveal';
import { cn } from '@/utils/helpers';

export default function SectionHeading({ eyebrow, title, intro, align = 'center', invert = false, className }) {
  return (
    <Reveal
      className={cn(
        'mb-14 max-w-2xl sm:mb-16',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <p className={cn('eyebrow mb-4 flex items-center gap-3', align === 'center' && 'justify-center')}>
          <span className="h-px w-8 bg-current" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className={cn('text-4xl leading-[1.1] sm:text-5xl', invert && 'text-white dark:text-white')}>{title}</h2>
      {intro && (
        <p className={cn('mt-5 text-base leading-relaxed sm:text-lg', invert ? 'text-white/65' : 'text-muted dark:text-white/60')}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
