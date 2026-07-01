import { Menu, X, Phone, Instagram, Facebook, Youtube, MapPin, Mail, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { CONTACT, contactTelHref } from '@/src/lib/contact';
import { Logo } from '@/src/components/ui/Logo';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Celebrities', href: '/celebrity' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Blog', href: '/blog' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-[100] transition-all duration-300 bg-black border-b border-white/5",
      isScrolled ? "py-2 shadow-lg shadow-black/50" : "py-2.5"
    )}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="rounded-lg bg-black px-1 py-0.5">
          <Logo size="lg" />
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <div className="flex items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "px-2.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium transition-colors",
                  location.pathname === link.href ? "text-primary-gold" : "text-white/45 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <a href={contactTelHref} className="hidden xl:flex items-center gap-2 text-white/60 hover:text-primary-gold transition-colors">
            <Phone size={13} className="text-primary-gold" />
            <span className="text-xs font-medium">{CONTACT.phoneDisplay}</span>
          </a>

          <Link to="/booking" className="btn-gold flex items-center gap-2 shrink-0">
            Book Event <ArrowRight size={12} />
          </Link>
        </div>

        <button
          className="lg:hidden w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-primary-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden absolute top-full left-0 w-full bg-black border-b border-white/8 px-4 py-4"
          >
            <div className="flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                    location.pathname === link.href ? "text-primary-gold bg-white/5" : "text-white/50 hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admin/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm text-white/30 hover:text-white"
              >
                CRM Login
              </Link>
            </div>
            <div className="mt-3 pt-3 border-t border-white/8 flex flex-col gap-2">
              <a href={contactTelHref} className="text-sm text-primary-gold">{CONTACT.phoneDisplay}</a>
              <Link to="/booking" onClick={() => setIsMobileMenuOpen(false)} className="btn-gold w-full text-center">
                Book Event
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/8 pt-12 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="mb-4">
              <Logo size="sm" linkToHome={false} />
            </div>
            <p className="text-white/35 text-sm leading-relaxed mb-5">
              Luxury weddings, corporate events, and celebrity management across India.
            </p>
            <div className="flex gap-2">
              {[Instagram, Facebook, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/8 flex items-center justify-center text-white/35 hover:text-primary-gold hover:border-primary-gold/30 transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="section-label">Quick Links</span>
            <ul className="space-y-2.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Booking', path: '/booking' },
                { name: 'FAQ', path: '/faq' },
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-white/35 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="section-label">Services</span>
            <ul className="space-y-2.5">
              {['Luxury Weddings', 'Corporate Events', 'Celebrity Management', 'Live Shows', 'Private Parties'].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-white/35 hover:text-white text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="section-label">Contact</span>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5 items-start">
                <Mail size={14} className="text-primary-gold mt-0.5 shrink-0" />
                <a href={`mailto:${CONTACT.email}`} className="text-white/50 hover:text-primary-gold transition-colors">{CONTACT.email}</a>
              </li>
              <li className="flex gap-2.5 items-start">
                <Phone size={14} className="text-primary-gold mt-0.5 shrink-0" />
                <a href={contactTelHref} className="text-white/50 hover:text-primary-gold transition-colors">{CONTACT.phoneDisplay}</a>
              </li>
              <li className="flex gap-2.5 items-start">
                <MapPin size={14} className="text-primary-gold mt-0.5 shrink-0" />
                <span className="text-white/50">{CONTACT.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-white/25 uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} AR Events & Celebrity Management</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary-gold transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
