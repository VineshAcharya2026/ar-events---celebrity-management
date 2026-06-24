import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, ArrowRight, Send } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { redirectToWhatsApp } from '@/src/lib/whatsapp';

export function PremiumLeadPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: 'Private Event'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem('hasSeenPremiumPopup');
      if (!hasSeenPopup) {
        setIsOpen(true);
        sessionStorage.setItem('hasSeenPremiumPopup', 'true');
      }
    }, 15000); // Show after 15 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        status: 'New',
        source: 'Premium Popup Lead',
        createdAt: serverTimestamp(),
      });
      redirectToWhatsApp({
        ...formData,
        email: 'N/A',
        source: 'Premium Popup Lead'
      });
      setIsSubmitted(true);
      setTimeout(() => setIsOpen(false), 5000);
    } catch (err) {
      console.error('Firestore submission failed:', err);
      setError('Unable to submit. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-luxury-black border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)]"
          >
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-gold/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-gold/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 text-white/20 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="p-12 md:p-20 text-center">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  <div className="w-20 h-20 bg-primary-gold rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl">
                    <Send className="text-black" size={32} />
                  </div>
                  <h2 className="text-4xl font-serif font-bold italic italic">Inquiry <span className="gold-gradient">Received</span></h2>
                  <p className="text-white/40 text-xl font-light italic">Your inquiry has been received. Our team will contact you shortly.</p>
                </motion.div>
              ) : (
                <>
                  <Sparkles className="text-primary-gold mx-auto mb-10 animate-pulse" size={40} />
                  <span className="text-primary-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-6 block italic">Special Inquiry</span>
                  <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 italic italic italic">Secure Your <br /><span className="gold-gradient italic italic">Booking Slot</span></h2>
                  <p className="text-white/30 text-lg font-light italic mb-12">
                    Enter your details to receive our exclusive portfolio and secure a priority event consultation.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <input 
                        required
                        type="text" 
                        placeholder="Your Name"
                        className="w-full bg-transparent border-b border-white/10 py-4 text-lg font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                      <input 
                        required
                        type="tel" 
                        placeholder="Phone Number"
                        className="w-full bg-transparent border-b border-white/10 py-4 text-lg font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <button 
                      disabled={isSubmitting}
                      className="btn-gold w-full flex items-center justify-center gap-4 py-6 text-sm group"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                      <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                    {error && <p className="text-red-400 text-sm">{error}</p>}
                  </form>
                </>
              )}
            </div>
            
            <div className="bg-white/[0.02] py-6 px-12 border-t border-white/5 flex justify-between items-center">
              <span className="text-[9px] uppercase tracking-widest text-white/10 font-bold">Absolute Privacy Guaranteed</span>
              <span className="text-[9px] uppercase tracking-widest text-white/10 font-bold">AR Events & Celebrity Management</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
