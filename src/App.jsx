import { BookingProvider } from './context/BookingContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/layout/WhatsAppButton';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Signature from './components/sections/Signature';
import Packages from './components/sections/Packages';
import Experts from './components/sections/Experts';
import Gallery from './components/sections/Gallery';
import Testimonials from './components/sections/Testimonials';
import Booking from './components/sections/Booking';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <BookingProvider>
      <div id="top">
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Services />
          <Signature />
          <Packages />
          <Experts />
          <Gallery />
          <Testimonials />
          <Booking />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </BookingProvider>
  );
}
