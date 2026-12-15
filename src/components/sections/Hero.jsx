import Img from '../ui/Img';
import Button from '../ui/Button';
import Container from '../ui/Container';
import { hero } from '../../data/content';
import { useBooking } from '../../context/BookingContext';
import { scrollToSection } from '../../lib/scroll';

export default function Hero() {
  const { startBooking } = useBooking();

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-20 animate-hero-zoom">
        <Img
          src={hero.image}
          alt="Elegant salon interior with styling chairs and warm lighting"
          width={1920}
          priority
          className="size-full object-cover"
        />
      </div>
      {/* Warm, subtle overlays for legibility */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cocoa/45" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-cocoa/70 via-cocoa/25 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-cocoa/50 to-transparent" />

      <Container className="pt-32 pb-24">
        <div className="max-w-3xl text-ivory">
          <p className="eyebrow animate-fade-up !text-gold-soft" style={{ animationDelay: '200ms' }}>
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-serif text-[clamp(3.25rem,9vw,7.5rem)] leading-[0.95] font-normal tracking-[0.01em] uppercase"
          >
            <span className="block animate-fade-up" style={{ animationDelay: '350ms' }}>
              {hero.title[0]}
            </span>
            <span className="block animate-fade-up" style={{ animationDelay: '500ms' }}>
              <em className="font-light normal-case italic text-gold-soft">{hero.title[1]}</em>
            </span>
          </h1>
          <p
            className="mt-8 max-w-xl animate-fade-up text-lg leading-relaxed font-light text-ivory/85 sm:text-xl"
            style={{ animationDelay: '700ms' }}
          >
            {hero.sub}
          </p>
          <div className="mt-11 flex animate-fade-up flex-col gap-4 sm:flex-row" style={{ animationDelay: '850ms' }}>
            <Button size="lg" variant="light" withArrow onClick={() => startBooking()}>
              Book an appointment
            </Button>
            <Button size="lg" variant="outline-light" onClick={() => scrollToSection('services')}>
              Explore our services
            </Button>
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] tracking-[0.4em] text-ivory/70 uppercase transition hover:text-ivory focus-visible:outline-2 focus-visible:outline-gold md:flex"
      >
        Scroll
        <span aria-hidden="true" className="relative h-12 w-px overflow-hidden bg-ivory/25">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[fade-up_2s_ease-in-out_infinite] bg-ivory" />
        </span>
      </button>
    </section>
  );
}
