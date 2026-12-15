# THE BEAUTY EDIT

A luxury beauty salon website built with **React 19**, **Vite**, **Tailwind CSS v4** and **Lucide** icons.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the production build
```

Requires Node.js 20.19+ (or 22.12+).

## Project structure

```
src/
├── App.jsx                     # Page composition
├── index.css                   # Tailwind v4 theme: ivory, beige, champagne gold, dusty rose, cocoa
├── data/content.js             # ALL copy, services, prices, packages, experts, images, contact
├── context/BookingContext.jsx  # Any "Book" button pre-selects a service/stylist in the form
├── hooks/                      # useInView, useActiveSection, useScrolled, useLockBody
├── lib/
│   ├── booking.js              # validation, WhatsApp links, booking submit (connect backend here)
│   ├── images.js               # responsive Unsplash srcSet helper
│   └── scroll.js
└── components/
    ├── ui/        # Button, Reveal, Img, Modal, Section, SectionHeading, Logo, Stars, SocialIcon
    ├── layout/    # Navbar (mobile menu), Footer, WhatsAppButton
    └── sections/  # Hero, About, Services, Signature, Packages, Experts,
                   # Gallery, Testimonials, Booking, Contact
```

## Before going live

- **Content:** prices, experts, testimonials, address, phone, email and WhatsApp number in `src/data/content.js` are **sample content**. Replace them with real details. `contact.whatsapp` must be in international format without `+` (e.g. `923211234567`).
- **Booking backend:** the form validates everything and sends a *request*. Until a backend is connected, the success screen clearly says the appointment is **not confirmed yet** and offers to send the details on WhatsApp. To connect your API or a booking tool, edit `submitBookingRequest()` in `src/lib/booking.js`. Return `confirmed: true` only when your backend really books the slot.
- **Photos:** images are Unsplash photo ids served at responsive sizes. Replace them with your own photos (full URLs or files in `/public`).
- **Map:** set `contact.mapQuery` to the salon's address.

## Features

- Full-screen hero, editorial split layouts and a dark "Art of Self-Care" signature section
- 10 service cards with category filter, starting prices and Book Now buttons that pre-fill the booking form
- Three packages (featured middle card), expert cards with "Book with…" buttons
- Asymmetrical gallery with category filter and keyboard-navigable lightbox
- Testimonials carousel: swipe, arrows, dots, keyboard, pause/play; autoplay pauses on hover and respects reduced motion
- Booking form: service and stylist selects, date (no past dates), time slots, Sunday-hours check, inline accessible errors
- WhatsApp booking: pre-filled booking message, contact button and a floating chat button
- Accessible: skip link, labelled controls, `aria-invalid` errors, focus-trapped dialogs, visible focus rings
- Performance: lazy images with `srcSet`, a preloaded hero image and a lazy map
