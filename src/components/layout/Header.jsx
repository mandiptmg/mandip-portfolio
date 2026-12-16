import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Mail, Phone } from 'lucide-react';
import Logo from '@/components/common/Logo';
import Button from '@/components/common/Button';
import ThemeToggle from '@/components/common/ThemeToggle';
import SocialLinks from '@/components/common/SocialLinks';
import useScrolled from '@/hooks/useScrolled';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';
import { cn } from '@/utils/helpers';
import navigation from '@/data/navigation.json';
import siteConfig from '@/data/siteConfig.json';

export default function Header() {
  const { pathname } = useLocation();
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close with Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          solid
            ? 'bg-paper/85 py-3 text-ink shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl dark:bg-ink/85 dark:text-white dark:shadow-[0_1px_0_rgba(255,255,255,0.08)]'
            : 'bg-transparent py-5 text-white'
        )}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {navigation.links.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      cn(
                        'relative py-1 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 hover:text-accent',
                        'after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100',
                        isActive && cn('after:scale-x-100', solid ? 'text-accent-dark dark:text-accent' : 'text-accent')
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button to={navigation.cta.path} size="sm" className="hidden sm:inline-flex">
              {navigation.cta.label}
            </Button>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-current/25 transition hover:border-accent hover:text-accent lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-28 text-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {navigation.links.map((link, i) => (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      className={({ isActive }) =>
                        cn(
                          'flex items-baseline gap-4 border-b border-white/10 py-4 font-heading text-4xl transition-colors hover:text-accent',
                          isActive ? 'text-accent' : 'text-white'
                        )
                      }
                    >
                      <span className="w-7 shrink-0 text-xs font-body tracking-luxe text-white/35">0{i + 1}</span>
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <Button to={navigation.cta.path} className="w-full" size="lg">
                {navigation.cta.label}
              </Button>
              <div className="mt-8 space-y-3 text-sm text-white/65">
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 hover:text-accent">
                  <Mail size={16} aria-hidden="true" /> {siteConfig.contact.email}
                </a>
                <a href={`tel:${siteConfig.contact.phoneRaw}`} className="flex items-center gap-3 hover:text-accent">
                  <Phone size={16} aria-hidden="true" /> {siteConfig.contact.phone}
                </a>
              </div>
              <SocialLinks className="mt-8" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
