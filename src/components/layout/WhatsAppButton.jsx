import SocialIcon from '../ui/SocialIcon';
import { useScrolled } from '../../hooks/useScrolled';
import { whatsappLink } from '../../lib/booking';

/** Floating WhatsApp button that appears once the visitor scrolls past the hero. */
export default function WhatsAppButton() {
  const visible = useScrolled(600);
  return (
    <a
      href={whatsappLink('Hello The Beauty Edit, I would like to book an appointment.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with The Beauty Edit on WhatsApp (opens in a new tab)"
      tabIndex={visible ? 0 : -1}
      className={`fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition-all duration-500 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:right-8 sm:bottom-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <SocialIcon name="WhatsApp" className="size-7" />
    </a>
  );
}
