import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare, Clock, Globe, ArrowRight, Instagram, Twitter, Linkedin } from 'lucide-react';
import { cn } from '@/src/lib/utils';

import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { redirectToWhatsApp } from '@/src/lib/whatsapp';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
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
        source: 'Quick Contact Form'
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Firestore submission failed:', err);
      setError('Unable to send message. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-28 md:pt-32 px-6 lg:px-8 text-center bg-mesh">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-3xl mx-auto glass-panel p-20 rounded-[3rem] border-primary-gold/20 backdrop-blur-3xl"
        >
          <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-10">
             <MessageSquare className="text-black" size={32} />
          </div>
          <h2 className="text-4xl font-serif font-bold mb-6 italic">Message <span className="gold-gradient">Sent</span></h2>
          <p className="text-white/40 text-lg font-light italic mb-10">Your inquiry has been successfully sent. Our team will review and respond shortly.</p>
          <button onClick={() => setIsSubmitted(false)} className="btn-gold">Send Another Message</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-shell bg-mesh relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary-gold/5 blur-[150px] rounded-full -translate-x-1/2 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary-gold/5 blur-[120px] rounded-full translate-x-1/4 -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-primary-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-8 block font-display">Get in Touch</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-none italic italic">Event <br /><span className="gold-gradient font-display italic italic">Inquiries</span></h1>
            <p className="text-white/30 text-xl font-light italic max-w-2xl mx-auto">Get in touch with our event planning team to start detailing your next celebration.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 md:mb-24">
          {/* Contact Methods Sidebar */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-12">
               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="flex gap-10 items-start group"
               >
                  <div className="w-16 h-16 rounded-[1.2rem] bg-zinc-900/50 border border-white/5 flex items-center justify-center text-primary-gold shrink-0 group-hover:bg-primary-gold group-hover:text-black transition-all duration-700 shadow-2xl">
                     <Phone size={28} />
                  </div>
                  <div>
                     <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-3 italic">Phone Call</p>
                     <h4 className="text-3xl font-serif font-bold mb-2 italic">Priority Line</h4>
                     <a href="tel:+919876543210" className="text-xl text-primary-gold font-light tracking-tighter hover:text-white transition-colors">+91 98765 43210</a>
                  </div>
               </motion.div>

               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.1 }}
                 className="flex gap-10 items-start group"
               >
                  <div className="w-16 h-16 rounded-[1.2rem] bg-zinc-900/50 border border-white/5 flex items-center justify-center text-primary-gold shrink-0 group-hover:bg-primary-gold group-hover:text-black transition-all duration-700 shadow-2xl">
                     <Mail size={28} />
                  </div>
                  <div>
                     <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-3 italic">Email Us</p>
                     <h4 className="text-3xl font-serif font-bold mb-2 italic">Secure Mail</h4>
                     <a href="mailto:info@arevents.com" className="text-xl text-primary-gold font-light tracking-tighter hover:text-white transition-colors">concierge@arevents.com</a>
                  </div>
               </motion.div>

               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.2 }}
                 className="flex gap-10 items-start group"
               >
                  <div className="w-16 h-16 rounded-[1.2rem] bg-zinc-900/50 border border-white/5 flex items-center justify-center text-primary-gold shrink-0 group-hover:bg-primary-gold group-hover:text-black transition-all duration-700 shadow-2xl">
                     <MapPin size={28} />
                  </div>
                  <div>
                     <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-3 italic">Our Office</p>
                     <h4 className="text-3xl font-serif font-bold mb-2 italic">BKC Corporate Tower</h4>
                     <p className="text-xl text-white/60 font-light italic">Floor 24, Elite G Block, BKC <br />Mumbai, MH 400051</p>
                  </div>
               </motion.div>
            </div>

            {/* Social Connect */}
            <div className="pt-20 border-t border-white/5">
                <p className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-bold mb-10">Digital Footprint</p>
                <div className="flex gap-8">
                   {[Instagram, Twitter, Linkedin].map((Icon, idx) => (
                     <button key={idx} className="w-14 h-14 rounded-2xl border border-white/5 flex items-center justify-center text-white/30 hover:text-primary-gold hover:border-primary-gold/30 hover:bg-white/[0.02] transition-all duration-500">
                        <Icon size={20} />
                     </button>
                   ))}
                </div>
            </div>
          </div>

          {/* Contact Form Main Card */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="luxury-card p-12 md:p-24 relative overflow-hidden backdrop-blur-3xl"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary-gold/5 blur-[100px] -z-10 rounded-full"></div>
              
              <div className="relative z-10">
                <h3 className="text-4xl font-serif font-bold mb-4 italic italic">Send a Message</h3>
                <p className="text-white/30 text-[10px] uppercase tracking-[0.4em] font-bold mb-16">Inquiry Form</p>
                
                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-3">
                       <label className="text-[9px] uppercase tracking-[0.3em] text-primary-gold/50 font-bold ml-1">Your Name</label>
                       <input 
                        type="text" 
                        required
                        placeholder="Enter your name" 
                        className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10" 
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                       />
                    </div>
                    <div className="space-y-3">
                       <label className="text-[9px] uppercase tracking-[0.3em] text-primary-gold/50 font-bold ml-1">Your Email</label>
                       <input 
                        type="email" 
                        required
                        placeholder="client@example.com" 
                        className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10" 
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                       />
                    </div>
                  </div>
                  <div className="space-y-3">
                     <label className="text-[9px] uppercase tracking-[0.3em] text-primary-gold/50 font-bold ml-1">Subject</label>
                     <input 
                      type="text" 
                      required
                      placeholder="Enter Subject" 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10" 
                      value={formData.subject}
                      onChange={e => setFormData({...formData, subject: e.target.value})}
                     />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[9px] uppercase tracking-[0.3em] text-primary-gold/50 font-bold ml-1">Message Details</label>
                     <textarea 
                      placeholder="Describe the atmosphere you wish to curate..." 
                      rows={2} 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all resize-none placeholder:text-white/10" 
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                     />
                  </div>
                  <div className="pt-10 flex flex-col items-end gap-4">
                    {error && <p className="text-red-400 text-sm w-full text-center">{error}</p>}
                    <button disabled={isSubmitting} className="btn-gold !px-16 flex items-center gap-4 group">
                       {isSubmitting ? "Sending..." : "Send Message"} 
                       <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Global Security & Values */}
        <section className="py-16 md:py-24 border-t border-white/5 relative bg-black/20 backdrop-blur-3xl rounded-[2rem]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 px-6 md:px-12">
            {[
              { icon: Globe, title: 'Global Presence', desc: 'Operating globally for outstanding results.' },
              { icon: Clock, title: 'Uninterrupted Concierge', desc: '24/7 dedicated support for elite planning.' },
              { icon: MessageSquare, title: 'Discreet Relations', desc: 'Privacy is the cornerstone of our operations.' },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-primary-gold mx-auto mb-8 group-hover:bg-primary-gold group-hover:text-black transition-all duration-700">
                   <item.icon size={24} />
                </div>
                <h4 className="text-xl font-serif font-bold italic mb-4">{item.title}</h4>
                <p className="text-white/30 text-sm font-light italic leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
