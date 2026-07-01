import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Star, ArrowRight, ShieldCheck, Play, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { redirectToWhatsApp } from '@/src/lib/whatsapp';
import { ContactInfo } from '@/src/components/ui/ContactInfo';
import { SafeImage } from '@/src/components/ui/SafeImage';
import { HOME_SERVICES, HOME_CELEBRITIES } from '@/src/lib/images';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

function QuickEnquiryForm() {
  const [formData, setFormData] = useState({ name: '', phone: '', eventType: 'Wedding' });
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
        source: 'Home Quick Enquiry',
        createdAt: serverTimestamp(),
      });
      redirectToWhatsApp({ ...formData, email: 'N/A', source: 'Home Quick Enquiry' });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Firestore submission failed:', err);
      setError('Unable to submit. Please call or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-6">
        <div className="w-12 h-12 bg-primary-gold rounded-full flex items-center justify-center mx-auto mb-4">
          <Send className="text-black" size={18} />
        </div>
        <h3 className="text-lg font-serif font-bold mb-2">Inquiry Submitted</h3>
        <p className="text-white/40 text-sm mb-4">We'll get back to you shortly.</p>
        <button onClick={() => setIsSubmitted(false)} className="text-primary-gold text-[10px] uppercase tracking-wider font-semibold">Submit Another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {[
        { key: 'name', label: 'Your Name', type: 'text', placeholder: 'Full Name' },
        { key: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 ...' },
      ].map((field) => (
        <div key={field.key} className="space-y-1.5">
          <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">{field.label}</label>
          <input
            required
            type={field.type}
            placeholder={field.placeholder}
            className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none transition-colors placeholder:text-white/20"
            value={formData[field.key as keyof typeof formData]}
            onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
          />
        </div>
      ))}
      <div className="space-y-1.5">
        <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Event Type</label>
        <select
          className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none cursor-pointer"
          value={formData.eventType}
          onChange={e => setFormData({ ...formData, eventType: e.target.value })}
        >
          {['Wedding', 'Corporate', 'Celebrity', 'Private'].map(o => (
            <option key={o} className="bg-zinc-900">{o}</option>
          ))}
        </select>
      </div>
      <button disabled={isSubmitting} className="btn-gold w-full flex items-center justify-center gap-2 mt-4">
        {isSubmitting ? 'Sending...' : 'Submit Inquiry'} <ArrowRight size={14} />
      </button>
      {error && <p className="text-red-400 text-xs text-center">{error}</p>}
    </form>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[72vh] pt-20 flex items-center justify-center overflow-hidden bg-black">
        <motion.div style={{ y, opacity }} className="absolute inset-0">
          <SafeImage
            imageKey="hero"
            alt="Luxury Event"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-luxury-black" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-label">Premium Event Management</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight">
              Defining The <span className="gold-gradient italic">Elite Event</span>
            </h1>
            <p className="text-white/55 text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Luxury weddings, corporate galas, and celebrity management across India.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/booking" className="btn-gold flex items-center gap-2">
                Book Your Event <ArrowRight size={14} />
              </Link>
              <Link to="/gallery" className="text-white/50 hover:text-white text-[10px] uppercase tracking-wider font-semibold flex items-center gap-2">
                <Play size={12} className="fill-current" /> View Gallery
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="section-y px-4 sm:px-6 lg:px-8 bg-luxury-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
            <div>
              <span className="section-label">Our Services</span>
              <h2 className="section-heading">Signature <span className="gold-gradient italic">Collections</span></h2>
            </div>
            <Link to="/services" className="btn-outline-gold shrink-0">View All</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOME_SERVICES.map((service, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp} className="luxury-card overflow-hidden group">
                <div className="h-44 relative overflow-hidden">
                  <SafeImage imageKey={service.imgKey} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute top-3 left-3 text-[9px] uppercase tracking-wider font-semibold text-primary-gold bg-black/50 px-2 py-0.5 rounded">{service.label}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-serif font-bold mb-1.5">{service.title}</h3>
                  <p className="text-white/40 text-xs mb-3 leading-relaxed">{service.desc}</p>
                  <Link to="/services" className="text-primary-gold text-[9px] uppercase tracking-wider font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all">
                    Details <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section-y px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/8">
            <SafeImage
              imageKey="eventPlanning"
              alt="Quality Events"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-heading mb-4">Trusted For <span className="gold-gradient italic">Excellence</span></h2>
            <p className="text-white/40 text-sm mb-6 leading-relaxed">Over a decade of managing high-stakes celebrations with precision and discretion.</p>
            <div className="space-y-4">
              {[
                { title: 'Global Concierge', desc: 'Exclusive venues and celebrity circles.' },
                { title: 'Obsessive Quality', desc: 'Precision-engineered logistics and execution.' },
                { title: 'Bespoke Identities', desc: 'Every event tailored to your vision.' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3 pb-4 border-b border-white/5 last:border-0">
                  <ShieldCheck className="text-primary-gold shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="text-sm font-serif font-bold mb-0.5">{item.title}</h4>
                    <p className="text-white/35 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-outline-gold inline-flex items-center gap-2 mt-6">
              Our Story <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Celebrity Marquee */}
      <section className="section-y overflow-hidden bg-black/30 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6 flex justify-between items-end">
          <div>
            <span className="section-label">Talent Network</span>
            <h2 className="text-xl md:text-2xl font-serif font-bold">Celebrity <span className="gold-gradient">Circle</span></h2>
          </div>
        </div>
        <div className="flex gap-5 animate-marquee whitespace-nowrap">
          {HOME_CELEBRITIES.flatMap(item => [item, item]).map((item, i) => (
            <div key={i} className="w-44 h-56 flex-shrink-0 relative group overflow-hidden rounded-lg">
              <SafeImage imageKey={item.imgKey} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="absolute bottom-3 left-3 text-white font-serif text-sm">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact + Form */}
      <section className="section-y px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <span className="section-label">Get In Touch</span>
            <h2 className="section-heading mb-3">Book a <span className="gold-gradient italic">Consultation</span></h2>
            <p className="text-white/40 text-sm mb-6 leading-relaxed">
              Start planning your next celebration. We respond to all inquiries promptly.
            </p>
            <ContactInfo variant="stacked" />
          </div>
          <div className="luxury-card p-6">
            <QuickEnquiryForm />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-y px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-3xl mx-auto text-center glass-panel rounded-2xl p-8 md:p-10">
          <span className="section-label">Ready to Begin?</span>
          <h2 className="section-heading mb-3">Plan Your <span className="gold-gradient italic">Grand Event</span></h2>
          <p className="text-white/40 text-sm mb-6 max-w-md mx-auto">Our specialists are ready to bring your vision to life.</p>
          <Link to="/booking" className="btn-gold inline-flex items-center gap-2">Request Consultation <ArrowRight size={14} /></Link>
        </div>
      </section>
    </div>
  );
}
