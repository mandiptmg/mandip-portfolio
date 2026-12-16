import { Link } from 'react-router-dom';
import { cn } from '@/utils/helpers';

const base =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium uppercase tracking-[0.16em] transition-all duration-300 focus-visible:outline-offset-4';

const variants = {
  primary: 'bg-accent text-ink hover:bg-accent-light',
  dark: 'bg-ink text-white hover:bg-charcoal dark:bg-white dark:text-ink dark:hover:bg-accent-light',
  outline:
    'border border-current text-white hover:border-accent hover:bg-accent hover:text-ink',
  outlineAdaptive:
    'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-white dark:border-white/30 dark:text-white dark:hover:border-accent dark:hover:bg-accent dark:hover:text-ink',
  link: 'px-0 text-ink hover:text-accent-dark dark:text-white dark:hover:text-accent',
};

const sizes = {
  sm: 'px-5 py-2.5 text-[11px]',
  md: 'px-7 py-3.5 text-xs',
  lg: 'px-9 py-4 text-xs',
};

/**
 * Polymorphic button: renders a router <Link> when `to` is set, an <a> when
 * `href` is set, and a <button> otherwise.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  external = false,
  ...rest
}) {
  const classes = cn(base, variants[variant], variant !== 'link' && sizes[size], className);

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
