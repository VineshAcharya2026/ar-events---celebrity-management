import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, Send } from 'lucide-react';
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
    }, 15000);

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
      setTimeout(() => setIsOpen(false), 3000);
    } catch (err) {
      console.error('Firestore submission failed:', err);
      setError('Unable to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/70"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="relative w-full max-w-sm bg-black border border-white/10 rounded-xl overflow-hidden shadow-2xl"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-white/30 hover:text-white transition-colors z-10"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="p-5">
              {isSubmitted ? (
                <div className="text-center py-2">
                  <div className="w-10 h-10 bg-primary-gold rounded-full flex items-center justify-center mx-auto mb-3">
                    <Send className="text-black" size={16} />
                  </div>
                  <h2 className="text-lg font-serif font-bold mb-1">Inquiry <span className="gold-gradient">Received</span></h2>
                  <p className="text-white/40 text-xs">We'll contact you shortly.</p>
                </div>
              ) : (
                <>
                  <span className="text-primary-gold uppercase tracking-wider text-[9px] font-semibold mb-1 block">Quick Inquiry</span>
                  <h2 className="text-lg font-serif font-bold mb-1 leading-tight">Book a <span className="gold-gradient">Consultation</span></h2>
                  <p className="text-white/35 text-xs mb-4 leading-relaxed">
                    Share your details for a priority callback.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/25"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone number"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/25"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                    <button
                      disabled={isSubmitting}
                      className="btn-gold w-full flex items-center justify-center gap-2 !py-2"
                    >
                      {isSubmitting ? 'Sending...' : 'Submit'}
                      <ArrowRight size={14} />
                    </button>
                    {error && <p className="text-red-400 text-[10px] text-center">{error}</p>}
                  </form>
                </>
              )}
            </div>

            <div className="bg-white/[0.03] py-2 px-5 border-t border-white/5 text-center">
              <span className="text-[8px] uppercase tracking-wider text-white/20">AR Events & Celebrity Management</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
