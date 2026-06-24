import { Routes, Route, useLocation, Link, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import React from 'react';
import { Navbar, Footer } from '@/src/components/layout/Navbar';
import { PremiumLeadPopup } from '@/src/components/ui/PremiumLeadPopup';
import Home from '@/src/pages/Home';
import Services from '@/src/pages/Services';
import Celebrity from '@/src/pages/CelebrityManagement';
import Booking from '@/src/pages/Booking';
import About from '@/src/pages/About';
import Gallery from '@/src/pages/Gallery';
import Contact from '@/src/pages/Contact';
import Blog from '@/src/pages/Blog';
import FAQ from '@/src/pages/FAQ';
import Testimonials from '@/src/pages/Testimonials';
import Admin from '@/src/pages/admin/Dashboard';
import AdminLogin from '@/src/pages/admin/Login';

export default function App() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-luxury-black text-white">
      <Navbar />
      
      <main className="flex-grow pb-20">
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
            <Route path="/celebrity" element={<PageWrapper><Celebrity /></PageWrapper>} />
            <Route path="/gallery" element={<PageWrapper><Gallery /></PageWrapper>} />
            <Route path="/booking" element={<PageWrapper><Booking /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            <Route path="/blog" element={<PageWrapper><Blog /></PageWrapper>} />
            <Route path="/faq" element={<PageWrapper><FAQ /></PageWrapper>} />
            <Route path="/testimonials" element={<PageWrapper><Testimonials /></PageWrapper>} />
            <Route path="/admin/login" element={<PageWrapper><AdminLogin /></PageWrapper>} />
            <Route path="/admin" element={<PageWrapper><Admin /></PageWrapper>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <PremiumLeadPopup />

      {/* Sticky Quick Connect */}
      <div className="fixed bottom-20 right-4 md:bottom-8 md:right-8 z-50 flex flex-col gap-4">
        {/* Sticky Book Now CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
        >
          <Link 
            to="/booking" 
            className="hidden md:flex items-center gap-3 bg-primary-gold text-black px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-[0_0_50px_rgba(212,175,55,0.3)] hover:scale-105 transition-all group"
          >
            Book Event <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="flex gap-4 justify-end">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            onClick={() => window.open('https://wa.me/919731735298', '_blank')}
            className="w-16 h-16 bg-emerald-500 rounded-3xl flex items-center justify-center shadow-[0_20px_50px_rgba(16,185,129,0.3)] hover:rotate-12 transition-all relative group"
          >
            <div className="absolute -top-12 right-0 bg-black/80 backdrop-blur-3xl px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-white/10">
              Talk to Expert
            </div>
            <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.43 5.623 1.43h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
