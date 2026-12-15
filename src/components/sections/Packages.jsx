import { Check } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { packages } from '../../data/content';
import { useBooking } from '../../context/BookingContext';

export default function Packages() {
  const { startBooking } = useBooking();

  return (
    <Section id="packages" aria-labelledby="packages-title">
      <SectionHeading
        id="packages-title"
        align="center"
        eyebrow="Pricing & packages"
        title="Curated"
        italic="beauty packages"
        intro="Thoughtfully paired treatments at a special price — ideal for a monthly ritual, a special occasion or a well-deserved gift."
      />

      <ul className="mx-auto mt-20 grid max-w-6xl gap-8 lg:grid-cols-3 lg:items-center lg:gap-6">
        {packages.map((pkg, i) => {
          const featured = pkg.featured;
          return (
            <Reveal as="li" key={pkg.id} delay={i * 120}>
              <article
                aria-label={`${pkg.name} package${featured ? ', most loved' : ''}`}
                className={`relative flex flex-col rounded-2xl p-9 text-center transition-all duration-700 hover:-translate-y-1.5 sm:p-11 ${
                  featured
                    ? 'bg-cocoa text-ivory shadow-lift lg:py-16'
                    : 'border border-sand bg-white/60 hover:border-gold/40 hover:shadow-soft'
                }`}
              >
                {featured && (
                  <p className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-5 py-1.5 text-[10px] font-medium tracking-[0.25em] whitespace-nowrap text-white uppercase">
                    Most loved
                  </p>
                )}
                <h3 className="font-serif text-3xl">{pkg.name}</h3>
                <p className={`mt-2 text-sm font-light ${featured ? 'text-ivory/65' : 'text-taupe'}`}>{pkg.note}</p>

                <p className="mt-8">
                  <span className={`text-sm ${featured ? 'text-gold-soft' : 'text-gold'}`}>Rs. </span>
                  <span className="font-serif text-6xl">{pkg.price}</span>
                </p>

                <div aria-hidden="true" className="mx-auto my-8 flex w-28 items-center gap-3">
                  <span className={`h-px flex-1 ${featured ? 'bg-ivory/20' : 'bg-sand'}`} />
                  <span className="size-1.5 rotate-45 bg-gold" />
                  <span className={`h-px flex-1 ${featured ? 'bg-ivory/20' : 'bg-sand'}`} />
                </div>

                <ul className="mx-auto space-y-4 text-left">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[15px] font-light">
                      <Check className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={featured ? 'gold' : 'outline'}
                  withArrow
                  className="mt-10 w-full"
                  onClick={() => startBooking({ service: `${pkg.name} package` })}
                  aria-label={`Book the ${pkg.name} package`}
                >
                  Book this package
                </Button>
              </article>
            </Reveal>
          );
        })}
      </ul>
      <p className="mt-12 text-center text-sm font-light text-taupe">
        Prices in Pakistani Rupees and may vary with hair length and products chosen. Gift vouchers available.
      </p>
    </Section>
  );
}
