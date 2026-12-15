/** Wordmark: small "THE" + serif "Beauty Edit". */
export default function Logo({ light = false, className = '', onClick }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label="The Beauty Edit — back to top"
      className={`group inline-flex flex-col items-start leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
        light ? 'text-ivory' : 'text-cocoa'
      } ${className}`}
    >
      <span className="text-[9px] font-medium tracking-[0.5em] text-gold">THE</span>
      <span className="mt-0.5 font-serif text-[26px] tracking-[0.06em]">
        Beauty <em className="font-light italic transition-colors duration-500 group-hover:text-gold">Edit</em>
      </span>
    </a>
  );
}
