import { Link } from 'react-router-dom';
import siteConfig from '@/data/siteConfig.json';
import { cn } from '@/utils/helpers';

export default function Logo({ className }) {
  const { logo, name } = siteConfig;
  return (
    <Link to="/" aria-label={`${name} — home`} className={cn('group inline-flex items-center gap-3', className)}>
      <span className="grid h-10 w-10 place-items-center border border-accent font-heading text-lg tracking-wide text-accent transition duration-300 group-hover:bg-accent group-hover:text-ink">
        {logo.monogram}
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg tracking-wide">{logo.text}</span>
        <span className="mt-1 text-[9px] font-medium uppercase tracking-luxe opacity-70">{logo.sub}</span>
      </span>
    </Link>
  );
}
