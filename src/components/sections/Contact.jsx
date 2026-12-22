import { Briefcase, Mail, MapPin, Phone } from 'lucide-react';
import Button from '@/components/common/Button';
import { SocialIcon } from '@/components/common/Icon';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import SocialLinks from '@/components/common/SocialLinks';
import ContactForm from './ContactForm';
import { whatsappLink } from '@/utils/helpers';
import contact from '@/data/contact.json';
import siteConfig from '@/data/siteConfig.json';

const info = siteConfig.contact;

const details = [
  { id: 'email', icon: Mail, label: 'Email', value: info.email, href: `mailto:${info.email}` },
  { id: 'phone', icon: Phone, label: 'Phone', value: info.phone, href: `tel:${info.phoneRaw}` },
  { id: 'location', icon: MapPin, label: 'Location', value: info.address },
  { id: 'availability', icon: Briefcase, label: 'Availability', value: info.availability },
];

export default function Contact({ showHeading = true }) {
  return (
    <section id="contact" className="section-y" aria-label={contact.title}>
      <div className="container-x">
        {showHeading && <SectionHeading eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />}

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <h3 className="text-2xl">{contact.infoTitle}</h3>
            <ul className="mt-8 space-y-6">
              {details.map(({ id, icon: Icon, label, value, href }) => (
                <li key={id} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-accent-dark/40 text-accent-dark dark:border-accent/40 dark:text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted dark:text-white/45">{label}</p>
                    {href ? (
                      <a href={href} className="mt-0.5 block text-ink transition-colors hover:text-accent-dark dark:text-white dark:hover:text-accent">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-ink dark:text-white">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <Button
              href={whatsappLink(info.whatsapp, contact.whatsapp.message)}
              external
              variant="outlineAdaptive"
              size="lg"
              className="mt-10 w-full sm:w-auto"
            >
              <SocialIcon platform="whatsapp" className="h-5 w-5" />
              {contact.whatsapp.label}
            </Button>

            <SocialLinks className="mt-8 text-ink dark:text-white" />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="border border-ink/10 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
