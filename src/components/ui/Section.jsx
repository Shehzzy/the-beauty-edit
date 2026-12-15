import Container from './Container';

/** Standard section wrapper with consistent, generous vertical rhythm. */
export default function Section({ id, className = '', containerClassName = '', children, ...rest }) {
  return (
    <section id={id} className={`relative py-24 md:py-36 ${className}`} {...rest}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
