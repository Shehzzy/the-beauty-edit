import { contact } from '../data/content';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts 0321 1234567, +92 321 1234567, 021-35871234
const PHONE_RE = /^\+?[0-9][0-9\s-]{8,15}[0-9]$/;

/** Today's date as YYYY-MM-DD in the visitor's local time zone. */
export function todayLocal() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function isSunday(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).getDay() === 0;
}

/** "2:30 PM" -> 870 */
function slotMinutes(label) {
  const [, h, m, ap] = label.match(/(\d+):(\d+)\s*(AM|PM)/);
  return ((Number(h) % 12) + (ap === 'PM' ? 12 : 0)) * 60 + Number(m);
}

export function validateBooking(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your full name.';
  else if (v.name.trim().length < 2) e.name = 'Name must be at least 2 characters.';

  if (!v.phone.trim()) e.phone = 'Please enter your phone number.';
  else if (!PHONE_RE.test(v.phone.trim())) e.phone = 'Please enter a valid phone number, e.g. 0321 1234567.';

  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';

  if (!v.service) e.service = 'Please choose a service.';

  if (!v.date) e.date = 'Please choose a preferred date.';
  else if (v.date < todayLocal()) e.date = 'Please choose today or a future date.';

  if (!v.time) e.time = 'Please choose a preferred time.';
  else if (v.date && isSunday(v.date)) {
    const mins = slotMinutes(v.time);
    if (mins < 12 * 60 || mins > 19 * 60) e.time = 'On Sundays we take appointments from 12:00 PM to 7:00 PM.';
  }

  if (v.notes.length > 500) e.notes = 'Notes must be 500 characters or fewer.';
  return e;
}

export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Builds a wa.me link with the booking details pre-filled as a message. */
export function whatsappLink(message) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function bookingMessage(v) {
  return [
    'Hello The Beauty Edit, I would like to request an appointment:',
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    `Service: ${v.service}`,
    `Stylist: ${v.stylist || 'No preference'}`,
    `Date: ${formatDate(v.date)}`,
    `Time: ${v.time}`,
    v.notes ? `Notes: ${v.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * Sends the appointment REQUEST.
 *
 * Out of the box this only simulates a network call, so the UI tells the
 * client their request is received and that the salon will confirm it —
 * it never claims the appointment is booked.
 *
 * To connect a real backend (your API, Formspree, Calendly, Fresha, etc.),
 * replace the body below, e.g.:
 *
 *   const res = await fetch('/api/appointments', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(data),
 *   });
 *   if (!res.ok) throw new Error('Booking failed');
 *   return { reference: (await res.json()).id, confirmed: true };
 */
export async function submitBookingRequest(data) {
  await new Promise((r) => setTimeout(r, 1200));
  if (import.meta.env.DEV) console.info('[The Beauty Edit] Booking request:', data);
  return { reference: `TBE-${Date.now().toString(36).toUpperCase().slice(-6)}`, confirmed: false };
}
