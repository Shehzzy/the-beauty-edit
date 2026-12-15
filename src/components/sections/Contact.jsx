import { Phone, Mail, MapPin, Clock, Navigation } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import SocialIcon from '../ui/SocialIcon';
import { contact, socials } from '../../data/content';
import { whatsappLink } from '../../lib/booking';

function Row({ icon: Icon, title, children }) {
  return (
    <li className="flex gap-5 border-b border-sand py-6 first:pt-0 last:border-0 last:pb-0">
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/40 text-gold">
        <Icon className="size-[18px]" strokeWidth={1.3} aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-[10px] font-medium tracking-[0.25em] text-taupe uppercase">{title}</h3>
        <div className="mt-1.5 text-[16px]">{children}</div>
      </div>
    </li>
  );
}

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapQuery)}`;

  return (
    <Section id="contact" aria-labelledby="contact-title" containerClassName="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div>
        <SectionHeading id="contact-title" eyebrow="Visit us" title="Find" italic="your calm" />
        <Reveal delay={150}>
          <ul className="mt-12">
            <Row icon={MapPin} title="Salon address">
              <address className="not-italic">{contact.address}</address>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm text-gold underline-offset-4 hover:underline">
                <Navigation className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                Get directions
              </a>
            </Row>
            <Row icon={Phone} title="Phone">
              <a href={contact.phoneHref} className="transition-colors hover:text-gold">
                {contact.phone}
              </a>
            </Row>
            <Row icon={Mail} title="Email">
              <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-gold">
                {contact.email}
              </a>
            </Row>
            <Row icon={Clock} title="Opening hours">
              <dl className="space-y-1">
                {contact.hours.map((h) => (
                  <div key={h.days} className="flex flex-wrap gap-x-3">
                    <dt className="font-light text-taupe">{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </Row>
          </ul>
        </Reveal>

        <Reveal delay={250} className="mt-10 flex flex-wrap items-center gap-4">
          <Button href={whatsappLink('Hello The Beauty Edit, I have a question.')} target="_blank" rel="noopener noreferrer" variant="gold">
            <SocialIcon name="WhatsApp" />
            Chat on WhatsApp
          </Button>
          <ul className="flex gap-2" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`The Beauty Edit on ${s.name} (opens in a new tab)`}
                  className="grid size-12 place-items-center rounded-full border border-beige text-cocoa transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:bg-gold hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal delay={150} className="relative min-h-[420px] overflow-hidden rounded-2xl border border-sand shadow-soft">
        <iframe
          title={`Map showing The Beauty Edit at ${contact.address}`}
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full sepia-[0.35] saturate-[0.7]"
        />
      </Reveal>
    </Section>
  );
}
