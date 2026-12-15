import { ArrowRight } from 'lucide-react';

const base =
  'group/btn inline-flex items-center justify-center gap-2.5 rounded-full text-[12px] font-medium tracking-[0.22em] uppercase transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60';

const variants = {
  primary: 'bg-cocoa text-ivory hover:bg-gold hover:shadow-lift',
  gold: 'bg-gold text-white hover:bg-cocoa hover:shadow-lift',
  light: 'bg-ivory text-cocoa hover:bg-gold hover:text-white',
  outline: 'border border-cocoa/25 text-cocoa hover:border-gold hover:bg-gold hover:text-white',
  'outline-light': 'border border-ivory/60 text-ivory backdrop-blur-sm hover:bg-ivory hover:text-cocoa',
};

const sizes = {
  sm: 'h-10 px-5',
  md: 'h-12 px-7',
  lg: 'h-14 px-9',
};

/** Renders an <a> when `href` is provided, otherwise a <button>. */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className = '',
  children,
  type = 'button',
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-500 group-hover/btn:translate-x-1"
          strokeWidth={1.5}
        />
      )}
    </>
  );
  return href ? (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  ) : (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
