import { motion } from 'motion/react';
import { MessageSquare, ArrowRight } from 'lucide-react';
import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { redirectToWhatsApp } from '@/src/lib/whatsapp';
import { ContactInfo } from '@/src/components/ui/ContactInfo';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        status: 'New',
        source: 'Contact Form',
        createdAt: serverTimestamp(),
      });
      redirectToWhatsApp({
        name: formData.name,
        email: formData.email,
        notes: `Subject: ${formData.subject}\n\n${formData.message}`,
        phone: 'N/A (Contact Form)',
        source: 'Contact Form',
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Firestore submission failed:', err);
      setError('Unable to send message. Please call or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="page-shell text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto luxury-card p-10">
          <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-5">
            <MessageSquare className="text-black" size={24} />
          </div>
          <h2 className="text-2xl font-serif font-bold mb-3">Message <span className="gold-gradient">Sent</span></h2>
          <p className="text-white/40 text-sm mb-6">We'll review your inquiry and respond shortly.</p>
          <button onClick={() => setIsSubmitted(false)} className="btn-gold">Send Another</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="section-label">Contact Us</span>
          <h1 className="section-heading">Event <span className="gold-gradient italic">Inquiries</span></h1>
          <p className="text-white/40 text-sm max-w-md mx-auto mt-2">Reach our planning team to start detailing your next celebration.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="luxury-card p-6">
              <h3 className="text-sm font-serif font-bold mb-4 text-primary-gold uppercase tracking-wider">Reach Us</h3>
              <ContactInfo variant="compact" />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="luxury-card p-6 md:p-8">
              <h3 className="text-lg font-serif font-bold mb-1">Send a Message</h3>
              <p className="text-white/30 text-[9px] uppercase tracking-wider font-semibold mb-6">Inquiry Form</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Name</label>
                    <input required type="text" placeholder="Your name" className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/20" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Email</label>
                    <input required type="email" placeholder="you@email.com" className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/20" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Subject</label>
                  <input required type="text" placeholder="Event inquiry" className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/20" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Message</label>
                  <textarea placeholder="Tell us about your event..." rows={3} className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none resize-none placeholder:text-white/20" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
                </div>
                {error && <p className="text-red-400 text-xs">{error}</p>}
                <button disabled={isSubmitting} className="btn-gold flex items-center gap-2">
                  {isSubmitting ? 'Sending...' : 'Send Message'} <ArrowRight size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
