/**
 * All site copy and data lives here so the components stay presentational.
 * Image values are Unsplash photo ids (see lib/images.js) — swap in full URLs
 * or files in /public (e.g. '/images/hero.jpg') for your own photography.
 *
 * NOTE: prices, experts, testimonials and contact details are SAMPLE CONTENT.
 * Replace them with the salon's real information before going live.
 */
import { Sparkles, Gem, MessageCircleHeart, Flower2 } from 'lucide-react';

export const brand = {
  name: 'THE BEAUTY EDIT',
  short: 'The Beauty Edit',
  tagline: 'A luxury salon for hair, skin, makeup and nails — where every visit is tailored to you.',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'packages', label: 'Packages' },
  { id: 'experts', label: 'Experts' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  image: 'photo-1560066984-138dadb4c035',
  eyebrow: 'Luxury hair, skin & beauty salon',
  title: ['Beauty is', 'an experience.'],
  sub: 'Discover your beauty, embrace your individuality. Experience exceptional care and treatments designed just for you.',
};

export const about = {
  image: 'photo-1522337360788-8b13dee7a37e',
  secondaryImage: 'photo-1487412947147-5cebf100ffc2',
  title: 'A little more about us',
  body: [
    'The Beauty Edit was created for people who want more than a quick appointment. We believe beauty is personal — so every visit begins with a conversation about you, your style and how you want to feel.',
    'Our stylists, makeup artists and skin therapists combine international training with genuine care, using premium, skin-kind products in a calm, beautifully designed space made for slowing down.',
  ],
  highlights: [
    { icon: Sparkles, title: 'Experienced professionals', text: 'Internationally trained stylists and artists.' },
    { icon: Gem, title: 'Premium products', text: 'Professional, salon-exclusive brands only.' },
    { icon: MessageCircleHeart, title: 'Personal consultations', text: 'Every treatment tailored after a one-to-one chat.' },
    { icon: Flower2, title: 'A luxurious space', text: 'Calm interiors, herbal tea and unhurried time.' },
  ],
  signature: { value: 'Est. 2018', label: 'Caring for clients with a personal touch' },
};

export const services = [
  {
    id: 'hair-styling',
    category: 'Hair',
    title: 'Hair Styling & Haircuts',
    image: 'photo-1562322140-8baeececf3df',
    text: 'Precision cuts, blow-dries and occasion styling shaped to your face and lifestyle.',
    price: '2,500',
  },
  {
    id: 'hair-colour',
    category: 'Hair',
    title: 'Hair Coloring & Highlights',
    image: 'photo-1560869713-7d0a29430803',
    text: 'Balayage, highlights and global colour with bond-protecting care for luminous results.',
    price: '6,500',
  },
  {
    id: 'hair-treatments',
    category: 'Hair',
    title: 'Hair Treatments',
    image: 'photo-1519699047748-de8e457a634e',
    text: 'Keratin, protein and scalp rituals that restore strength, softness and shine.',
    price: '5,000',
  },
  {
    id: 'bridal',
    category: 'Makeup',
    title: 'Bridal Makeup',
    image: 'photo-1487412947147-5cebf100ffc2',
    text: 'Timeless bridal looks with a trial session, airbrush finish and day-long wear.',
    price: '45,000',
  },
  {
    id: 'party',
    category: 'Makeup',
    title: 'Party Makeup',
    image: 'photo-1512496015851-a90fb38ba796',
    text: 'Soft glam to statement evening looks, finished with lashes and setting.',
    price: '8,000',
  },
  {
    id: 'facial',
    category: 'Skin',
    title: 'Facial & Skincare',
    image: 'photo-1570172619644-dfd03ed5d881',
    text: 'Hydrating, brightening and anti-ageing facials prescribed after a skin analysis.',
    price: '4,500',
  },
  {
    id: 'mani-pedi',
    category: 'Nails',
    title: 'Manicure & Pedicure',
    image: 'photo-1604654894610-df63bc536371',
    text: 'Classic and spa rituals with exfoliation, massage and long-wear polish.',
    price: '3,000',
  },
  {
    id: 'nail-art',
    category: 'Nails',
    title: 'Nail Extensions & Nail Art',
    image: 'photo-1610992015732-2449b76344bc',
    text: 'Gel and acrylic extensions with hand-painted, minimalist or chrome designs.',
    price: '4,000',
  },
  {
    id: 'brows-lashes',
    category: 'Brows & Lashes',
    title: 'Eyebrow & Eyelash Services',
    image: 'photo-1583001931096-959e9a1a6223',
    text: 'Brow shaping, tinting, lamination and lash lifts or extensions.',
    price: '1,500',
  },
  {
    id: 'waxing',
    category: 'Body',
    title: 'Waxing & Threading',
    image: 'photo-1519415510236-718bdfcd89c8',
    text: 'Gentle, hygienic hair removal using premium low-temperature wax.',
    price: '800',
  },
];

export const signature = {
  title: 'The art of self-care',
  intro:
    'Our signature rituals are the treatments clients return for again and again — unhurried, deeply restorative and finished with care.',
  mainImage: 'photo-1540555700478-4be289fbecef',
  sideImage: 'photo-1616394584738-fc6e612e71b9',
  items: [
    {
      name: 'The Glass Skin Facial',
      duration: '75 min',
      text: 'Double cleanse, enzyme peel, hydrating infusion and LED therapy for a lit-from-within glow.',
      service: 'Facial & Skincare',
    },
    {
      name: 'Silk Gloss Hair Ritual',
      duration: '90 min',
      text: 'Scalp massage, bond-repair mask and glossing treatment, finished with a signature blow-dry.',
      service: 'Hair Treatments',
    },
    {
      name: 'The Bridal Edit',
      duration: 'Full day',
      text: 'Trial, skin prep, hair and makeup by our senior artists, with touch-ups through your ceremony.',
      service: 'Bridal Makeup',
    },
  ],
};

export const packages = [
  {
    id: 'essential',
    name: 'Essential Beauty',
    price: '7,500',
    note: 'Perfect for a monthly refresh',
    features: ['Hair wash and styling', 'Basic manicure', 'Basic facial'],
  },
  {
    id: 'signature',
    name: 'Signature Glow',
    price: '12,500',
    note: 'Our most-loved package',
    featured: true,
    features: ['Hair styling', 'Premium facial', 'Manicure and pedicure'],
  },
  {
    id: 'luxury',
    name: 'The Luxury Experience',
    price: '19,500',
    note: 'A half-day of complete indulgence',
    features: [
      'Hair treatment',
      'Premium facial',
      'Full manicure and pedicure',
      'Professional makeup consultation',
    ],
  },
];

export const experts = [
  {
    name: 'Amna Siddiqui',
    role: 'Creative Director',
    specialty: 'Precision cuts & colour',
    image: 'photo-1580489944761-15a19d654956',
    intro: 'Trained in London, Amna has 12 years of experience creating effortless, lived-in colour.',
  },
  {
    name: 'Mahnoor Iqbal',
    role: 'Senior Makeup Artist',
    specialty: 'Bridal & editorial makeup',
    image: 'photo-1544005313-94ddf0286df2',
    intro: 'Known for luminous, skin-first bridal looks that photograph beautifully and last all day.',
  },
  {
    name: 'Zara Hussain',
    role: 'Lead Skin Therapist',
    specialty: 'Facials & skin health',
    image: 'photo-1531123897727-8f129e1688ce',
    intro: 'A licensed aesthetician who designs every facial around a detailed skin consultation.',
  },
  {
    name: 'Hira Shah',
    role: 'Nail & Lash Specialist',
    specialty: 'Nail art & lash lifts',
    image: 'photo-1534528741775-53994a69daeb',
    intro: 'Detail-obsessed artist behind our minimalist nail designs and natural lash lifts.',
  },
];

export const gallery = [
  { image: 'photo-1522337360788-8b13dee7a37e', label: 'Hair transformation', category: 'Hair', span: 'md:row-span-2' },
  { image: 'photo-1487412947147-5cebf100ffc2', label: 'Bridal makeup', category: 'Makeup', span: '' },
  { image: 'photo-1600948836101-f9ffda59d250', label: 'Salon interior', category: 'Salon', span: 'md:col-span-2' },
  { image: 'photo-1610992015732-2449b76344bc', label: 'Nail art', category: 'Nails', span: '' },
  { image: 'photo-1570172619644-dfd03ed5d881', label: 'Skincare treatment', category: 'Skin', span: 'md:row-span-2' },
  { image: 'photo-1512496015851-a90fb38ba796', label: 'Party makeup', category: 'Makeup', span: '' },
  { image: 'photo-1521590832167-7bcbfaa6381f', label: 'Styling stations', category: 'Salon', span: 'md:col-span-2' },
  { image: 'photo-1562322140-8baeececf3df', label: 'Precision cut', category: 'Hair', span: '' },
];

export const testimonials = [
  {
    name: 'Sana Rehman',
    detail: 'Bridal client',
    image: 'photo-1438761681033-6461ffad8d80',
    rating: 5,
    quote:
      'Mahnoor understood exactly what I wanted. My bridal makeup felt like me, only more radiant, and it lasted through a twelve-hour day.',
  },
  {
    name: 'Ayesha Khan',
    detail: 'Colour client',
    image: 'photo-1494790108377-be9c29b29330',
    rating: 5,
    quote:
      'Finally a salon that listens. My balayage is soft and natural, and the consultation made me feel completely looked after.',
  },
  {
    name: 'Maria Javed',
    detail: 'Skincare client',
    image: 'photo-1517841905240-472988babdf9',
    rating: 5,
    quote:
      'The Glass Skin Facial is pure bliss. Calm space, gentle hands and my skin has never looked better.',
  },
  {
    name: 'Rabia Anwar',
    detail: 'Nails & lashes',
    image: 'photo-1529626455594-4ff0802cfb7e',
    rating: 5,
    quote:
      'Hira’s nail art is so delicate and precise. I get compliments every time — I will not go anywhere else now.',
  },
];

export const contact = {
  phone: '+92 321 1234567',
  phoneHref: 'tel:+923211234567',
  whatsapp: '923211234567', // international format, no + or spaces
  email: 'hello@thebeautyedit.pk',
  address: '18-C Lane 4, Zamzama Commercial, DHA Phase 5, Karachi',
  mapQuery: 'Zamzama Commercial DHA Phase 5 Karachi',
  hours: [
    { days: 'Monday – Saturday', time: '10:00 AM – 9:00 PM' },
    { days: 'Sunday', time: '12:00 PM – 8:00 PM' },
  ],
};

export const socials = [
  { name: 'Instagram', href: 'https://instagram.com/' },
  { name: 'Facebook', href: 'https://facebook.com/' },
  { name: 'TikTok', href: 'https://tiktok.com/' },
];

/** Time slots offered in the booking form (every 30 minutes, 10 AM – 8 PM). */
export const timeSlots = Array.from({ length: 21 }, (_, i) => {
  const mins = 10 * 60 + i * 30;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const h12 = ((h24 + 11) % 12) + 1;
  return `${h12}:${m === 0 ? '00' : m} ${h24 < 12 ? 'AM' : 'PM'}`;
});
