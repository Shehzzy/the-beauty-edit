import { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, CalendarCheck2, Loader2, MessageCircle } from 'lucide-react';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Button from '../ui/Button';
import SocialIcon from '../ui/SocialIcon';
import { services, packages, experts, timeSlots, contact } from '../../data/content';
import { useBooking } from '../../context/BookingContext';
import {
  validateBooking,
  todayLocal,
  formatDate,
  whatsappLink,
  bookingMessage,
  submitBookingRequest,
} from '../../lib/booking';

const empty = { name: '', phone: '', email: '', service: '', stylist: '', date: '', time: '', notes: '' };
const REQUIRED = ['name', 'phone', 'email', 'service', 'date', 'time'];

const SELECT_ARROW = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#b8956a" stroke-width="1.5"><path d="M6 9l6 6 6-6"/></svg>',
)}")`;

const control =
  'w-full rounded-xl border bg-ivory px-4 py-3.5 text-base text-cocoa placeholder:text-taupe/50 transition-all outline-none focus:border-gold focus:ring-4 focus:ring-gold/15';

function Field({ id, label, error, required, hint, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[11px] font-medium tracking-[0.18em] text-cocoa/80 uppercase">
        {label}
        {required ? (
          <span className="text-gold" aria-hidden="true">
            {' '}
            *
          </span>
        ) : (
          <span className="ml-1 tracking-normal normal-case text-taupe/70">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-taupe">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-[#a6493f]">
          <AlertCircle className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export default function Booking() {
  const uid = useId();
  const fid = (n) => `${uid}-${n}`;
  const { preset } = useBooking();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | received | error
  const [request, setRequest] = useState(null);
  const resultRef = useRef(null);

  // Apply a preset coming from any "Book" button on the page
  useEffect(() => {
    if (!preset.nonce) return;
    setStatus((s) => (s === 'received' ? 'idle' : s));
    setValues((v) => ({
      ...v,
      service: preset.service || v.service,
      stylist: preset.stylist || v.stylist,
    }));
  }, [preset]);

  useEffect(() => {
    if (status === 'received') resultRef.current?.focus();
  }, [status]);

  const update = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name] || (name === 'date' && touched.time)) setErrors(validateBooking(next));
  };

  const blur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validateBooking(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validateBooking(values);
    setErrors(found);
    setTouched(Object.fromEntries([...REQUIRED, 'notes'].map((k) => [k, true])));
    const first = [...REQUIRED, 'notes'].find((k) => found[k]);
    if (first) {
      document.getElementById(fid(first))?.focus();
      return;
    }
    setStatus('submitting');
    try {
      const res = await submitBookingRequest(values);
      setRequest({ ...values, ...res });
      setStatus('received');
      setValues(empty);
      setTouched({});
    } catch {
      setStatus('error');
    }
  };

  const props = (name) => {
    const err = touched[name] && errors[name];
    return {
      id: fid(name),
      name,
      value: values[name],
      onChange: update,
      onBlur: blur,
      'aria-invalid': err ? 'true' : 'false',
      'aria-describedby': err ? `${fid(name)}-error` : undefined,
      'aria-required': REQUIRED.includes(name) ? 'true' : undefined,
      className: `${control} ${err ? 'border-[#a6493f]/60' : 'border-sand'}`,
    };
  };
  const selectStyle = { backgroundImage: SELECT_ARROW, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '18px' };
  const err = (n) => (touched[n] ? errors[n] : undefined);

  return (
    <section id="booking" aria-labelledby="booking-title" className="relative isolate overflow-hidden py-24 md:py-36">
      <Img src="photo-1600948836101-f9ffda59d250" alt="" width={1920} className="absolute inset-0 -z-20 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cocoa/80" />

      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Intro */}
        <div className="text-ivory lg:pt-6">
          <Reveal as="p" className="eyebrow !text-gold-soft">
            Book an appointment
          </Reveal>
          <Reveal as="h2" id="booking-title" delay={80} className="mt-5 font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.02] uppercase">
            Your beauty appointment <em className="font-light normal-case italic text-gold-soft">awaits.</em>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-6 max-w-md text-[17px] leading-relaxed font-light text-ivory/75">
            Tell us what you would love and when suits you. Our team will check availability and confirm your
            appointment by phone or WhatsApp, usually within two hours during opening times.
          </Reveal>
          <Reveal delay={240} className="mt-10 space-y-5">
            {[
              ['01', 'Send your request', 'Choose a service, stylist and a time that suits you.'],
              ['02', 'We confirm availability', 'We call or WhatsApp you to confirm or suggest a time.'],
              ['03', 'Arrive and unwind', 'Your consultation and treatment are ready when you are.'],
            ].map(([n, t, d]) => (
              <div key={n} className="flex gap-5">
                <span className="font-serif text-2xl text-gold-soft italic">{n}</span>
                <div>
                  <p className="font-serif text-xl">{t}</p>
                  <p className="text-sm font-light text-ivory/65">{d}</p>
                </div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={300} className="mt-10">
            <Button
              href={whatsappLink('Hello The Beauty Edit, I would like to book an appointment.')}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline-light"
            >
              <SocialIcon name="WhatsApp" />
              Prefer WhatsApp? Chat with us
            </Button>
          </Reveal>
        </div>

        {/* Form card */}
        <Reveal delay={150} className="rounded-2xl bg-ivory p-7 shadow-lift sm:p-10">
          {status === 'received' && request ? (
            <div ref={resultRef} tabIndex={-1} role="status" className="outline-none">
              <span className="grid size-16 place-items-center rounded-full bg-gold/15 text-gold">
                <CalendarCheck2 className="size-8" strokeWidth={1.3} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-serif text-4xl">Request received, {request.name.split(' ')[0]}.</h3>
              <p className="mt-3 leading-relaxed font-light text-taupe">
                {request.confirmed
                  ? 'Your appointment is confirmed. A confirmation has been sent to your email.'
                  : 'Thank you. Your appointment is not confirmed yet: our team will check availability and contact you shortly to confirm it.'}
              </p>
              <dl className="mt-8 grid gap-4 rounded-xl border border-sand bg-cream/60 p-6 text-sm sm:grid-cols-2">
                {[
                  ['Reference', request.reference],
                  ['Service', request.service],
                  ['Stylist', request.stylist || 'No preference'],
                  ['Requested for', `${formatDate(request.date)}, ${request.time}`],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[10px] tracking-[0.2em] text-taupe uppercase">{k}</dt>
                    <dd className="mt-1 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={whatsappLink(bookingMessage(request))} target="_blank" rel="noopener noreferrer" variant="gold">
                  <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  Send on WhatsApp too
                </Button>
                <Button variant="outline" onClick={() => setStatus('idle')}>
                  Make another request
                </Button>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
              <Field id={fid('name')} label="Full name" error={err('name')} required className="sm:col-span-2">
                <input type="text" autoComplete="name" placeholder="Your full name" {...props('name')} />
              </Field>
              <Field id={fid('phone')} label="Phone number" error={err('phone')} required>
                <input type="tel" autoComplete="tel" inputMode="tel" placeholder="0321 1234567" {...props('phone')} />
              </Field>
              <Field id={fid('email')} label="Email address" error={err('email')} required>
                <input type="email" autoComplete="email" placeholder="you@example.com" {...props('email')} />
              </Field>

              <Field id={fid('service')} label="Select service" error={err('service')} required>
                <select {...props('service')} style={selectStyle} className={`${props('service').className} cursor-pointer appearance-none pr-11`}>
                  <option value="">Choose a service</option>
                  <optgroup label="Services">
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title} (from Rs. {s.price})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Packages">
                    {packages.map((p) => (
                      <option key={p.id} value={`${p.name} package`}>
                        {p.name} package (Rs. {p.price})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </Field>
              <Field id={fid('stylist')} label="Preferred stylist">
                <select {...props('stylist')} style={selectStyle} className={`${props('stylist').className} cursor-pointer appearance-none pr-11`}>
                  <option value="">No preference</option>
                  {experts.map((x) => (
                    <option key={x.name} value={x.name}>
                      {x.name}, {x.role}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id={fid('date')} label="Appointment date" error={err('date')} required>
                <input type="date" min={todayLocal()} {...props('date')} />
              </Field>
              <Field id={fid('time')} label="Preferred time" error={err('time')} required hint="Sundays: 12:00 PM – 7:00 PM">
                <select {...props('time')} style={selectStyle} className={`${props('time').className} cursor-pointer appearance-none pr-11`}>
                  <option value="">Choose a time</option>
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id={fid('notes')} label="Additional notes" error={err('notes')} className="sm:col-span-2">
                <textarea rows={4} maxLength={500} placeholder="Allergies, hair length, inspiration or anything we should know…" {...props('notes')} />
              </Field>

              {status === 'error' && (
                <p role="alert" className="flex items-center gap-2 rounded-xl bg-[#a6493f]/10 p-4 text-sm text-[#a6493f] sm:col-span-2">
                  <AlertCircle className="size-5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  We could not send your request. Please try again, or call us on {contact.phone}.
                </p>
              )}

              <div className="sm:col-span-2">
                <Button type="submit" size="lg" disabled={status === 'submitting'} className="w-full">
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Sending request…
                    </>
                  ) : (
                    'Confirm appointment'
                  )}
                </Button>
                <p className="mt-4 text-center text-xs font-light text-taupe">
                  Submitting sends a request. Your appointment is confirmed once our team contacts you.
                </p>
              </div>
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
