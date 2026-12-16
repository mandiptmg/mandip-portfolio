import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '@/components/common/Logo';
import SocialLinks from '@/components/common/SocialLinks';
import navigation from '@/data/navigation.json';
import services from '@/data/services.json';
import footer from '@/data/footer.json';
import siteConfig from '@/data/siteConfig.json';

const linkClass = 'transition-colors duration-300 hover:text-accent';

export default function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className="bg-ink text-white/65">
      <div className="container-x grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo className="text-white" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{footer.intro}</p>
          <div className="mt-7 text-white">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-luxe text-white/45">{footer.socialTitle}</p>
            <SocialLinks />
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="mb-5 font-body text-[11px] font-medium uppercase tracking-luxe !text-white">
            {footer.quickLinksTitle}
          </h2>
          <ul className="space-y-3 text-sm">
            {navigation.links.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="mb-5 font-body text-[11px] font-medium uppercase tracking-luxe !text-white">
            {footer.servicesTitle}
          </h2>
          <ul className="space-y-3 text-sm">
            {services.items.map((item) => (
              <li key={item.id}>
                <Link to={`/contact?service=${item.id}`} className={linkClass}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="mb-5 font-body text-[11px] font-medium uppercase tracking-luxe !text-white">
            {footer.contactTitle}
          </h2>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={`mailto:${contact.email}`} className={`flex items-start gap-3 ${linkClass}`}>
                <Mail size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${contact.phoneRaw}`} className={`flex items-start gap-3 ${linkClass}`}>
                <Phone size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              {contact.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {footer.copyright}
          </p>
          <p className="font-heading italic text-white/45">{footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
