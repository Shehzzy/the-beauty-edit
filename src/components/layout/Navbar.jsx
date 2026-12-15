import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import SocialIcon from '../ui/SocialIcon';
import { navLinks, contact, socials } from '../../data/content';
import { useScrolled } from '../../hooks/useScrolled';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useLockBody } from '../../hooks/useLockBody';
import { useBooking } from '../../context/BookingContext';
import { scrollToSection } from '../../lib/scroll';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);
  const active = useActiveSection(navLinks.map((l) => l.id));
  const { startBooking } = useBooking();
  useLockBody(open);
  const solid = scrolled || open;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => e.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
  };

  const book = () => {
    setOpen(false);
    startBooking();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'border-b border-sand/80 bg-ivory/90 py-3 shadow-[0_10px_30px_-20px_rgba(59,42,34,0.3)] backdrop-blur-xl' : 'py-6'
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded bg-cocoa px-4 py-2 text-ivory focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
      >
        Skip to content
      </a>

      <nav aria-label="Main" className="mx-auto flex max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Logo
          light={!solid}
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            history.replaceState(null, '', ' ');
          }}
        />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={go(link.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative px-4 py-2 text-[12px] font-medium tracking-[0.2em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold ${
                    solid ? (isActive ? 'text-gold' : 'text-cocoa/75 hover:text-cocoa') : isActive ? 'text-gold-soft' : 'text-ivory/85 hover:text-ivory'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 bottom-0 h-px origin-center bg-gold transition-transform duration-500 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Button size="sm" variant={solid ? 'primary' : 'light'} onClick={book} className="hidden sm:inline-flex">
            Book now
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`grid size-11 place-items-center rounded-full border transition focus-visible:outline-2 focus-visible:outline-gold lg:hidden ${
              solid ? 'border-cocoa/20 text-cocoa hover:border-gold' : 'border-ivory/40 text-ivory'
            }`}
          >
            {open ? <X className="size-5" strokeWidth={1.5} aria-hidden="true" /> : <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[70px] bottom-0 overflow-y-auto bg-ivory px-6 pt-8 pb-12 lg:hidden"
      >
        <ul>
          {navLinks.map((link, i) => (
            <li key={link.id} className="animate-fade-up border-b border-sand" style={{ animationDelay: `${i * 60}ms` }}>
              <a
                href={`#${link.id}`}
                onClick={go(link.id)}
                className={`block py-5 font-serif text-4xl transition-colors ${active === link.id ? 'text-gold italic' : 'text-cocoa hover:text-gold'}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Button size="lg" onClick={book} className="mt-10 w-full">
          Book an appointment
        </Button>
        <p className="mt-10 text-sm text-taupe">{contact.phone}</p>
        <p className="text-sm text-taupe">{contact.email}</p>
        <div className="mt-6 flex gap-3">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`The Beauty Edit on ${s.name}`}
              className="grid size-11 place-items-center rounded-full border border-sand text-cocoa hover:border-gold hover:text-gold"
            >
              <SocialIcon name={s.name} />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
