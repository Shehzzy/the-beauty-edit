import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Modal from '../ui/Modal';
import { gallery } from '../../data/content';

export default function Gallery() {
  const categories = useMemo(() => ['All', ...new Set(gallery.map((g) => g.category))], []);
  const [filter, setFilter] = useState('All');
  const items = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter);

  const [index, setIndex] = useState(null);
  const open = index !== null;
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((dir) => setIndex((i) => (i + dir + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, step]);

  const current = open ? items[index] : null;

  return (
    <Section id="gallery" aria-labelledby="gallery-title">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <SectionHeading id="gallery-title" eyebrow="Our work" title="A portfolio of" italic="quiet luxury" />
        <Reveal delay={200}>
          <div role="group" aria-label="Filter gallery" className="no-scrollbar -mx-5 flex gap-6 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`relative shrink-0 py-2 font-serif text-xl transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold ${
                  filter === c ? 'text-cocoa italic' : 'text-taupe/70 hover:text-cocoa'
                }`}
              >
                {c}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px bg-gold transition-transform duration-500 ${filter === c ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <ul key={filter} className="mt-14 grid auto-rows-[260px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[230px] md:grid-cols-4 md:gap-5">
        {items.map((item, i) => (
          <Reveal as="li" key={item.label} delay={(i % 4) * 80} className={filter === 'All' ? item.span : ''}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View photo: ${item.label}`}
              className="group relative block size-full overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <Img
                src={item.image}
                alt={item.label}
                width={900}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="absolute inset-0 size-full object-cover transition-all duration-[1.4s] ease-out group-hover:scale-105 group-hover:brightness-[0.8]"
              />
              <span className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between rounded-xl bg-ivory/90 px-4 py-3 opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span className="text-left">
                  <span className="block text-[10px] tracking-[0.25em] text-gold uppercase">{item.category}</span>
                  <span className="font-serif text-lg text-cocoa">{item.label}</span>
                </span>
                <Plus className="size-5 text-cocoa" strokeWidth={1.3} aria-hidden="true" />
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      <Modal open={open} onClose={close} title={current?.label} className="max-w-5xl">
        {current && (
          <figure>
            <Img src={current.image} alt={current.label} width={1600} className="max-h-[75vh] w-full object-cover" />
            <figcaption className="flex items-center justify-between gap-4 p-5">
              <span>
                <span className="block text-[10px] tracking-[0.25em] text-gold uppercase">{current.category}</span>
                <span className="font-serif text-2xl">{current.label}</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="mr-2 text-sm text-taupe" aria-live="polite">
                  {index + 1} / {items.length}
                </span>
                {[
                  { dir: -1, label: 'Previous photo', Icon: ChevronLeft },
                  { dir: 1, label: 'Next photo', Icon: ChevronRight },
                ].map(({ dir, label, Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => step(dir)}
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border border-sand transition hover:border-gold hover:bg-gold hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
                  >
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                ))}
              </span>
            </figcaption>
          </figure>
        )}
      </Modal>
    </Section>
  );
}
