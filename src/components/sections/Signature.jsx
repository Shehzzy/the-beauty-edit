import { Clock } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import { signature } from '../../data/content';
import { useBooking } from '../../context/BookingContext';

export default function Signature() {
  const { startBooking } = useBooking();

  return (
    <Section id="signature" aria-labelledby="signature-title" className="overflow-hidden bg-cocoa text-ivory">
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-20 size-[480px] rounded-full bg-gold/15 blur-[120px]" />

      <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        {/* Editorial photo pair */}
        <Reveal className="relative grid grid-cols-[1.5fr_1fr] gap-4 sm:gap-6">
          <div className="overflow-hidden rounded-t-full rounded-b-2xl">
            <Img
              src={signature.mainImage}
              alt="Client relaxing during a spa facial treatment"
              sizes="(min-width: 1024px) 32vw, 60vw"
              className="aspect-[3/4.4] size-full object-cover transition-transform duration-[2s] hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-end gap-6">
            <div className="overflow-hidden rounded-2xl">
              <Img
                src={signature.sideImage}
                alt="Premium skincare serums on a marble surface"
                width={700}
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="aspect-[3/4] size-full object-cover transition-transform duration-[2s] hover:scale-105"
              />
            </div>
            <p className="font-serif text-lg leading-snug italic text-gold-soft sm:text-2xl">
              “Time for you, beautifully spent.”
            </p>
          </div>
        </Reveal>

        {/* Rituals */}
        <div className="flex flex-col justify-center">
          <SectionHeading
            id="signature-title"
            eyebrow="Our signature experience"
            title="The art of"
            italic="self-care"
            intro={signature.intro}
            light
          />
          <ol className="mt-12 divide-y divide-ivory/15 border-y border-ivory/15">
            {signature.items.map((item, i) => (
              <Reveal as="li" key={item.name} delay={i * 100}>
                <button
                  type="button"
                  onClick={() => startBooking({ service: item.service })}
                  className="group grid w-full grid-cols-[auto_1fr_auto] items-start gap-5 py-7 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  aria-label={`Book ${item.name}`}
                >
                  <span className="font-serif text-lg text-gold italic">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-serif text-2xl transition-colors duration-500 group-hover:text-gold-soft sm:text-3xl">
                      {item.name}
                    </span>
                    <span className="mt-2 block text-[15px] leading-relaxed font-light text-ivory/70">{item.text}</span>
                  </span>
                  <span className="flex flex-col items-end gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs whitespace-nowrap text-ivory/60">
                      <Clock className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                      {item.duration}
                    </span>
                    <span className="text-[11px] tracking-[0.2em] text-gold-soft uppercase opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      Book
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
