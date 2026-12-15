import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Button from '../ui/Button';
import { about } from '../../data/content';
import { scrollToSection } from '../../lib/scroll';

export default function About() {
  return (
    <Section id="about" aria-labelledby="about-title" containerClassName="grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
      {/* Copy */}
      <div>
        <SectionHeading id="about-title" eyebrow="Our story" title={about.title} />
        {about.body.map((p, i) => (
          <Reveal as="p" key={i} delay={200 + i * 80} className="mt-6 text-[17px] leading-relaxed font-light text-taupe">
            {p}
          </Reveal>
        ))}

        <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {about.highlights.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 90} className="group flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold/40 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-white">
                <Icon className="size-5" strokeWidth={1.3} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-xl">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed font-light text-taupe">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={200} className="mt-12">
          <Button variant="outline" withArrow onClick={() => scrollToSection('services')}>
            Discover our services
          </Button>
        </Reveal>
      </div>

      {/* Photography */}
      <Reveal className="relative pb-16 sm:pr-12">
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-[200px] rounded-b-2xl shadow-soft">
          <Img
            src={about.image}
            alt="Stylist finishing a client's hair in the salon"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="size-full object-cover transition-transform duration-[2s] hover:scale-105"
          />
        </div>
        <div className="absolute right-0 bottom-0 hidden w-[44%] overflow-hidden rounded-2xl border-[10px] border-ivory shadow-lift sm:block">
          <Img
            src={about.secondaryImage}
            alt="Makeup artist applying soft glam makeup"
            width={700}
            sizes="22vw"
            className="aspect-[4/5] size-full object-cover"
          />
        </div>
        <div className="absolute bottom-6 left-6 rounded-2xl bg-ivory/90 px-6 py-5 shadow-soft backdrop-blur sm:bottom-24 sm:-left-8">
          <p className="font-serif text-3xl italic text-gold">{about.signature.value}</p>
          <p className="mt-1 max-w-[180px] text-xs leading-relaxed text-taupe">{about.signature.label}</p>
        </div>
      </Reveal>
    </Section>
  );
}
