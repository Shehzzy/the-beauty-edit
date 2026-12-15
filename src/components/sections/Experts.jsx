import { CalendarHeart } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import { experts } from '../../data/content';
import { useBooking } from '../../context/BookingContext';

export default function Experts() {
  const { startBooking } = useBooking();

  return (
    <Section id="experts" aria-labelledby="experts-title" className="bg-cream">
      <SectionHeading
        id="experts-title"
        eyebrow="Meet our experts"
        title="The hands"
        italic="behind the beauty"
        intro="Our artists bring international training, an eye for detail and a genuine love for what they do."
      />

      <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {experts.map((e, i) => (
          <Reveal as="li" key={e.name} delay={i * 100}>
            <article className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[160px] rounded-b-2xl bg-sand">
                <Img
                  src={e.image}
                  alt={`Portrait of ${e.name}`}
                  width={700}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="size-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-3 bottom-3 translate-y-2 rounded-xl bg-ivory/95 p-4 opacity-0 max-lg:translate-y-0 max-lg:opacity-100 shadow-soft backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <button
                    type="button"
                    onClick={() => startBooking({ stylist: e.name })}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-cocoa py-3 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <CalendarHeart className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    Book with {e.name.split(' ')[0]}
                  </button>
                </div>
              </div>
              <div className="pt-6 text-center">
                <p className="eyebrow !text-[10px]">{e.role}</p>
                <h3 className="mt-2 font-serif text-[28px] leading-none">{e.name}</h3>
                <p className="mt-2 text-sm text-gold italic">{e.specialty}</p>
                <p className="mx-auto mt-3 max-w-[260px] text-sm leading-relaxed font-light text-taupe">{e.intro}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
