import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import { services } from '../../data/content';
import { useBooking } from '../../context/BookingContext';

function ServiceCard({ service, onBook, delay }) {
  return (
    <Reveal as="li" delay={delay} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-white/60 transition-all duration-700 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-lift">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Img
            src={service.image}
            alt=""
            width={700}
            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="size-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          />
          <span className="absolute top-4 left-4 rounded-full bg-ivory/90 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-cocoa uppercase backdrop-blur">
            {service.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-serif text-2xl leading-tight">{service.title}</h3>
          <p className="mt-3 flex-1 text-[15px] leading-relaxed font-light text-taupe">{service.text}</p>
          <div className="mt-6 flex items-end justify-between gap-4 border-t border-sand pt-5">
            <p>
              <span className="block text-[10px] tracking-[0.2em] text-taupe uppercase">Starting from</span>
              <span className="font-serif text-2xl text-gold">Rs. {service.price}</span>
            </p>
            <button
              type="button"
              onClick={() => onBook({ service: service.title })}
              aria-label={`Book ${service.title}`}
              className="inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-500 group-hover:border-cocoa group-hover:bg-cocoa group-hover:text-ivory hover:!bg-gold hover:!border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Book now
              <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Services() {
  const { startBooking } = useBooking();
  const categories = useMemo(() => ['All', ...new Set(services.map((s) => s.category))], []);
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? services : services.filter((s) => s.category === filter);

  return (
    <Section id="services" aria-labelledby="services-title" className="bg-cream">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <SectionHeading
          id="services-title"
          eyebrow="Our services"
          title="Treatments"
          italic="made for you"
          intro="From a fresh cut to a full bridal transformation, every service begins with a consultation and ends with you feeling your best."
        />
        <Reveal delay={200}>
          <div role="group" aria-label="Filter services by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:justify-end lg:px-0">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-gold ${
                  filter === c ? 'border-cocoa bg-cocoa text-ivory' : 'border-beige text-cocoa/80 hover:border-gold hover:text-gold'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <ul key={filter} className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {visible.map((s, i) => (
          <ServiceCard key={s.id} service={s} onBook={startBooking} delay={(i % 4) * 90} />
        ))}
      </ul>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {filter === 'All' ? '' : filter} services
      </p>
    </Section>
  );
}
