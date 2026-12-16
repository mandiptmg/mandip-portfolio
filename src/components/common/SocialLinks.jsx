import { SocialIcon } from './Icon';
import { cn } from '@/utils/helpers';
import siteConfig from '@/data/siteConfig.json';

export default function SocialLinks({ className, linkClassName }) {
  return (
    <ul className={cn('flex items-center gap-3', className)}>
      {siteConfig.social.map((item) => (
        <li key={item.platform}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${siteConfig.name} on ${item.label}`}
            className={cn(
              'grid h-10 w-10 place-items-center rounded-full border border-current/30 transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ink',
              linkClassName
            )}
          >
            <SocialIcon platform={item.platform} className="h-[18px] w-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
