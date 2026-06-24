import { Menu, X, Phone, MessageSquare, Instagram, Facebook, Youtube, Sparkles, MapPin, Mail, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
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
    { name: 'CRM Login', href: '/admin/login' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-[100] transition-all duration-1000",
      isScrolled 
        ? "bg-black/40 backdrop-blur-[40px] py-4 border-b border-white/5" 
        : "bg-transparent py-4 md:py-6"
    )}>
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4 group">
          <motion.div 
            whileHover={{ rotate: 180 }}
            transition={{ duration: 1 }}
            className="w-12 h-12 bg-primary-gold rounded-2xl rotate-45 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.3)] group-hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] transition-all"
          >
            <span className="text-black font-black -rotate-45 text-lg">AR</span>
          </motion.div>
          <div className="flex flex-col">
            <span className="text-2xl font-serif font-black tracking-tighter gold-gradient italic leading-none">AR EVENTS</span>
            <div className="flex items-center gap-2 mt-1">
               <Sparkles size={8} className="text-primary-gold animate-pulse" />
               <span className="text-[9px] uppercase tracking-[0.5em] font-bold text-white/40">Events & Celebrities</span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav - High-End Minimalism */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "px-4 py-2 text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-700 relative group/link",
                  location.pathname === link.href ? "text-primary-gold" : "text-white/40 hover:text-white"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute bottom-0 left-4 right-4 h-[1px] bg-primary-gold transition-all duration-700 origin-left scale-x-0 group-hover/link:scale-x-100",
                  location.pathname === link.href && "scale-x-100"
                )} />
              </Link>
            ))}
          </div>
          
          <div className="hidden xl:flex items-center gap-8 mr-8 border-r border-white/5 pr-8">
            <a href="tel:+919731735298" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-primary-gold group-hover:bg-primary-gold group-hover:text-black transition-all duration-500">
                <Phone size={14} />
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] uppercase tracking-widest text-white/40 font-bold">Inquiries</span>
                <span className="text-[12px] font-serif font-bold text-white group-hover:text-primary-gold transition-colors">+91 97317 35298</span>
              </div>
            </a>
          </div>
          
          <Link to="/booking" className="btn-gold !py-3 !px-8 text-[10px] !rounded-xl group flex items-center gap-3">
            Book Event <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary-gold hover:bg-white/10 transition-all"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu - Immersive Modal */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-3xl flex flex-col p-12 lg:hidden"
          >
            <div className="flex justify-between items-center mb-24">
               <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-gold rounded-xl rotate-45 flex items-center justify-center">
                     <span className="text-black font-black -rotate-45 text-sm">AR</span>
                  </div>
                  <span className="text-2xl font-serif font-black gold-gradient">AR EVENTS</span>
               </Link>
               <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary-gold"
               >
                  <X size={24} />
               </button>
            </div>

            <div className="flex flex-col gap-8">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                   <Link
                     to={link.href}
                     onClick={() => setIsMobileMenuOpen(false)}
                     className={cn(
                        "text-5xl font-serif font-bold italic tracking-tight transition-all duration-500",
                        location.pathname === link.href ? "gold-gradient" : "text-white/20 hover:text-white"
                     )}
                   >
                     {link.name}
                   </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto">
               <Link 
                 to="/booking" 
                 onClick={() => setIsMobileMenuOpen(false)}
                 className="btn-gold w-full !py-6 text-xl !rounded-[1.5rem] flex items-center justify-center"
               >
                 Book Now
               </Link>
               <div className="flex gap-8 justify-center mt-12 opacity-30">
                  <Instagram size={24} />
                  <Facebook size={24} />
                  <Youtube size={24} />
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-black relative overflow-hidden border-t border-white/10 pt-24 pb-12">
      {/* Background Decor */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary-gold/5 blur-[150px] -z-10 rounded-full translate-x-1/4 translate-y-1/4"></div>

      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 bg-primary-gold rounded-xl rotate-45 flex items-center justify-center">
                <span className="text-black font-black -rotate-45 text-sm">AR</span>
              </div>
              <span className="text-2xl font-serif font-black gold-gradient italic">AR EVENTS</span>
            </div>
            <p className="text-white/30 text-xl font-light italic leading-relaxed mb-12">
              Creating extraordinary events where high-end planning meets elite celebrity management.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-14 h-14 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/40 hover:text-primary-gold hover:border-primary-gold/40 hover:bg-white/[0.05] transition-all duration-700 group">
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="text-primary-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-10 block italic">Quick Links</span>
            <ul className="space-y-6">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Celebrities', path: '/celebrity' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'FAQ', path: '/faq' }
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.path} 
                    className="text-white/30 hover:text-white transition-all text-lg italic font-light hover:pl-4 duration-500 block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-primary-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-10 block italic">Specializations</span>
            <ul className="space-y-6">
              {['Luxury Weddings', 'Corporate Events', 'Celebrity Management', 'Live Shows', 'Private Parties', 'Award Shows'].map((item) => (
                <li key={item}>
                  <Link 
                    to="/services" 
                    className="text-white/30 hover:text-white transition-all text-lg italic font-light hover:pl-4 duration-500 block"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-primary-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-10 block italic">Contact Us</span>
            <ul className="space-y-10 text-white/30">
              <li className="flex gap-6 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-primary-gold group-hover:scale-110 transition-all duration-700">
                   <Mail size={18} />
                </div>
                <div>
                   <p className="text-[10px] uppercase tracking-widest font-bold mb-1 text-white/10 italic">Email Us</p>
                   <span className="text-lg italic font-light group-hover:text-white transition-colors">mandates@arevents.vip</span>
                </div>
              </li>
              <li className="flex gap-6 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-primary-gold group-hover:scale-110 transition-all duration-700">
                   <Phone size={18} />
                </div>
                <div>
                   <p className="text-[10px] uppercase tracking-widest font-bold mb-1 text-white/10 italic">Call Us</p>
                   <span className="text-lg italic font-light group-hover:text-white transition-colors">+91 97317 35298</span>
                </div>
              </li>
              <li className="flex gap-6 group">
                <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-primary-gold group-hover:scale-110 transition-all duration-700">
                   <MapPin size={18} />
                </div>
                <div>
                   <p className="text-[10px] uppercase tracking-widest font-bold mb-1 text-white/10 italic">Our Office</p>
                   <span className="text-lg italic font-light">Elite Tower, BKC, Mumbai 051</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6 text-[10px] text-white/10 uppercase tracking-[0.4em] font-bold italic">
             <p>&copy; {new Date().getFullYear()} AR Events & Celebrity Management</p>
             <div className="w-1 h-1 rounded-full bg-primary-gold/20"></div>
             <p className="hidden md:block">System Active</p>
          </div>
          <div className="flex gap-12 text-[10px] text-white/10 uppercase tracking-[0.5em] font-bold italic">
            <a href="#" className="hover:text-primary-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
