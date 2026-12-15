import { ArrowUp } from 'lucide-react';
import Container from '../ui/Container';
import Logo from '../ui/Logo';
import SocialIcon from '../ui/SocialIcon';
import { brand, navLinks, services, contact, socials } from '../../data/content';
import { scrollToSection } from '../../lib/scroll';
import { useBooking } from '../../context/BookingContext';

export default function Footer() {
  const { startBooking } = useBooking();
  const year = new Date().getFullYear();
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };
  const heading = 'text-[11px] font-medium tracking-[0.25em] text-gold-soft uppercase';
  const link = 'font-light text-ivory/70 transition-colors hover:text-gold-soft';

  return (
    <footer className="bg-cocoa text-ivory">
      <Container className="grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1.2fr]">
        <div>
          <Logo
            light
            onClick={(e) => {
              e.preventDefault();
              toTop();
            }}
          />
          <p className="mt-6 max-w-xs leading-relaxed font-light text-ivory/70">{brand.tagline}</p>
          <ul className="mt-8 flex gap-3" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`The Beauty Edit on ${s.name} (opens in a new tab)`}
                  className="grid size-11 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-all duration-500 hover:border-gold hover:bg-gold hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className={heading}>Explore</h2>
          <ul className="mt-6 space-y-3">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(l.id);
                  }}
                  className={link}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Services</h2>
          <ul className="mt-6 space-y-3">
            {services.slice(0, 7).map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => startBooking({ service: s.title })} className={`${link} text-left`}>
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Contact</h2>
          <address className="mt-6 space-y-3 font-light text-ivory/70 not-italic">
            <p>{contact.address}</p>
            <p>
              <a href={contact.phoneHref} className="hover:text-gold-soft">
                {contact.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="break-all hover:text-gold-soft">
                {contact.email}
              </a>
            </p>
          </address>
          <ul className="mt-6 space-y-1 text-sm font-light text-ivory/60">
            {contact.hours.map((h) => (
              <li key={h.days}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-ivory/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-sm font-light text-ivory/55 sm:flex-row">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={toTop}
            className="inline-flex items-center gap-2 transition-colors hover:text-gold-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Back to top
            <ArrowUp className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </Container>
      </div>
    </footer>
  );
}
