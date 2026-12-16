import { cn } from '@/utils/helpers';

export default function CategoryFilter({ categories, active, onChange, counts = {} }) {
  return (
    <div role="group" aria-label="Filter projects by category" className="mb-12 flex flex-wrap justify-center gap-2.5 sm:gap-3">
      {categories.map((category) => {
        const isActive = category === active;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(category)}
            className={cn(
              'border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-all duration-300',
              isActive
                ? 'border-accent bg-accent text-ink'
                : 'border-ink/20 text-ink hover:border-accent-dark hover:text-accent-dark dark:border-white/20 dark:text-white/80 dark:hover:border-accent dark:hover:text-accent'
            )}
          >
            {category}
            {counts[category] !== undefined && <span className="ml-2 opacity-55">{counts[category]}</span>}
          </button>
        );
      })}
    </div>
  );
}
