import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Stars from '../ui/Stars';
import { testimonials } from '../../data/content';

const AUTOPLAY_MS = 6000;

/**
 * Accessible carousel built on native scroll-snap:
 * swipe on touch, Prev/Next buttons, dots, arrow keys, and an autoplay
 * that pauses on hover/focus and can be stopped by the visitor.
 */
export default function Testimonials() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const n = testimonials.length;
    const target = track.children[((i % n) + n) % n];
    track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: 'smooth' });
  }, []);

  // Track which slide is in view
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(Number(en.target.dataset.index));
        });
      },
      { root: track, threshold: 0.6 },
    );
    [...track.children].forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  // Autoplay (disabled when the visitor prefers reduced motion)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!playing || hovered || reduce) return;
    const id = setInterval(() => goTo(active + 1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [playing, hovered, active, goTo]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(active + 1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  const navBtn =
    'grid size-12 place-items-center rounded-full border border-beige text-cocoa transition hover:border-gold hover:bg-gold hover:text-white focus-visible:outline-2 focus-visible:outline-gold';

  return (
    <Section id="testimonials" aria-labelledby="testimonials-title" className="bg-cream">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading id="testimonials-title" eyebrow="Client love" title="Kind words" italic="from our clients" />
        <Reveal delay={200} className="flex items-center gap-3">
          <button
            type="button"
            className={navBtn}
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause automatic rotation' : 'Play automatic rotation'}
          >
            {playing ? <Pause className="size-4" strokeWidth={1.5} aria-hidden="true" /> : <Play className="size-4" strokeWidth={1.5} aria-hidden="true" />}
          </button>
          <button type="button" className={navBtn} onClick={() => goTo(active - 1)} aria-label="Previous review">
            <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button type="button" className={navBtn} onClick={() => goTo(active + 1)} aria-label="Next review">
            <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </Reveal>
      </div>

      <Reveal delay={150}>
        <ul
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client reviews"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold"
        >
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              data-index={i}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${testimonials.length}`}
              className="w-[88%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <figure className="flex h-full flex-col rounded-2xl border border-sand bg-ivory p-8 transition-shadow duration-500 hover:shadow-soft sm:p-10">
                <Quote className="mb-5 size-8 text-gold-soft" strokeWidth={1} aria-hidden="true" />
                <Stars rating={t.rating} />
                <blockquote className="mt-5 flex-1 font-serif text-[22px] leading-snug text-cocoa italic">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <Img src={t.image} alt="" width={160} sizes="56px" className="size-14 rounded-full object-cover ring-1 ring-gold/40 ring-offset-2 ring-offset-ivory" />
                  <span>
                    <span className="block font-medium">{t.name}</span>
                    <span className="block text-sm font-light text-taupe">{t.detail}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-10 flex justify-center gap-2">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show review ${i + 1}`}
            aria-current={active === i ? 'true' : undefined}
            className="grid h-11 place-items-center px-1 focus-visible:outline-2 focus-visible:outline-gold"
          >
            <span className={`block h-1 rounded-full transition-all duration-500 ${active === i ? 'w-8 bg-gold' : 'w-3 bg-beige'}`} />
          </button>
        ))}
      </div>
    </Section>
  );
}
