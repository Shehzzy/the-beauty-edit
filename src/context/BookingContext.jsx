import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { scrollToSection } from '../lib/scroll';

/**
 * Lets any "Book" button on the page (service cards, packages, experts,
 * signature rituals) pre-select a service and/or stylist in the booking
 * form, then scroll to it.
 */
const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [preset, setPreset] = useState({ service: '', stylist: '', nonce: 0 });

  const startBooking = useCallback(({ service = '', stylist = '' } = {}) => {
    setPreset((p) => ({ service, stylist, nonce: p.nonce + 1 }));
    scrollToSection('booking');
  }, []);

  const value = useMemo(() => ({ preset, startBooking }), [preset, startBooking]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>');
  return ctx;
}
