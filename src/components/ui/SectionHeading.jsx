import Reveal from './Reveal';

/**
 * Eyebrow + elegant serif title + optional intro.
 * Pass `italic` to set part of the title in italic (e.g. title="The art of" italic="self-care").
 */
export default function SectionHeading({ eyebrow, title, italic, intro, align = 'left', id, light = false, className = '' }) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <Reveal as="p" className={`eyebrow flex items-center gap-4 ${centered ? 'justify-center' : ''}`}>
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
          {eyebrow}
          {centered && <span aria-hidden="true" className="h-px w-8 bg-gold" />}
        </Reveal>
      )}
      <Reveal
        as="h2"
        id={id}
        delay={80}
        className={`mt-5 font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.02] font-normal uppercase tracking-[0.02em] ${
          light ? 'text-ivory' : 'text-cocoa'
        }`}
      >
        {title}
        {italic && (
          <>
            {' '}
            <em className="font-light text-gold normal-case italic">{italic}</em>
          </>
        )}
      </Reveal>
      {intro && (
        <Reveal
          as="p"
          delay={160}
          className={`mt-6 text-[17px] leading-relaxed font-light ${light ? 'text-ivory/75' : 'text-taupe'}`}
        >
          {intro}
        </Reveal>
      )}
    </div>
  );
}
