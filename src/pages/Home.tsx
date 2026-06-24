import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Star, ArrowRight, ShieldCheck, Trophy, Users, Play, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { redirectToWhatsApp } from '@/src/lib/whatsapp';

const staggeredContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

function QuickEnquiryForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: 'Wedding'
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
        source: 'Home Quick Enquiry',
        createdAt: serverTimestamp(),
      });
      redirectToWhatsApp({
        ...formData,
        email: 'N/A',
        source: 'Home Quick Enquiry'
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Firestore submission failed:', err);
      setError('Unable to submit inquiry. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 bg-primary-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
          <Send className="text-black" size={24} />
        </div>
        <h3 className="text-2xl font-serif font-bold mb-4">Inquiry Submitted</h3>
        <p className="text-white/40 text-sm italic mb-8">An event planner will get in touch with you shortly.</p>
        <button onClick={() => setIsSubmitted(false)} className="text-primary-gold text-[10px] uppercase tracking-widest font-bold font-display">Submit Another Inquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-3">
        <label className="text-[9px] uppercase tracking-[0.3em] text-primary-gold/50 font-bold ml-1">Your Name</label>
        <input 
          required
          type="text" 
          placeholder="Full Name" 
          className="w-full bg-transparent border-b border-white/10 py-3 text-lg font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/5"
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
        />
      </div>
      <div className="space-y-3">
        <label className="text-[9px] uppercase tracking-[0.3em] text-primary-gold/50 font-bold ml-1">Phone Number</label>
        <input 
          required
          type="tel" 
          placeholder="+91 ...." 
          className="w-full bg-transparent border-b border-white/10 py-3 text-lg font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/5"
          value={formData.phone}
          onChange={e => setFormData({...formData, phone: e.target.value})}
        />
      </div>
      <div className="space-y-3">
        <label className="text-[9px] uppercase tracking-[0.3em] text-primary-gold/50 font-bold ml-1">Event Type</label>
        <select 
          className="w-full bg-transparent border-b border-white/10 py-3 text-lg font-serif text-white focus:border-primary-gold outline-none transition-all appearance-none cursor-pointer"
          value={formData.eventType}
          onChange={e => setFormData({...formData, eventType: e.target.value})}
        >
          <option className="bg-zinc-900">Wedding</option>
          <option className="bg-zinc-900">Corporate</option>
          <option className="bg-zinc-900">Celebrity</option>
          <option className="bg-zinc-900">Private</option>
        </select>
      </div>
      <button 
        disabled={isSubmitting}
        className="btn-gold w-full flex items-center justify-center gap-3 mt-10"
      >
        {isSubmitting ? "Processing..." : "Submit Inquiry"}
        <ArrowRight size={16} />
      </button>
      {error && <p className="text-red-400 text-sm text-center mt-4">{error}</p>}
    </form>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <div className="flex flex-col bg-mesh">
      {/* Cinematic Hero Section */}
      <section ref={heroRef} className="relative min-h-screen pt-24 flex items-center justify-center overflow-hidden bg-black">
        <motion.div style={{ y, opacity, scale }} className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074&auto=format&fit=crop" 
            alt="Luxury Event" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-luxury-black"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span 
              initial={{ opacity: 0, tracking: '0.2em' }}
              animate={{ opacity: 1, tracking: '0.8em' }}
              transition={{ duration: 1.5, delay: 0.2 }}
              className="uppercase text-primary-gold text-[10px] md:text-xs mb-8 block font-bold"
            >
              The Architecture of Excellence
            </motion.span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-[0.9] tracking-tighter">
              Defining The <br />
              <span className="gold-gradient italic font-display">Elite Event</span>
            </h1>
            <p className="text-white/60 text-base md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed italic">
              India's premier sanctuary for luxury weddings, corporate galas, and celebrity management. We curate legacies that resonate across time.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <Link to="/booking" className="btn-gold group flex items-center gap-3">
                Begin Your Journey <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/gallery" className="text-white/60 hover:text-white transition-colors flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary-gold transition-colors">
                  <Play size={16} className="fill-white group-hover:fill-primary-gold" />
                </div>
                <span className="uppercase tracking-widest text-[10px] font-bold">Watch Showreel</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <div className="absolute bottom-12 left-12 hidden lg:flex flex-col gap-6 border-l border-white/10 pl-6 py-4">
          <span className="vertical-text text-[9px] text-white/30 font-bold">Scroll To Explore</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-primary-gold to-transparent"></div>
        </div>

        <div className="absolute bottom-12 right-12 hidden lg:block">
           <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold mb-2">Udaipur • Mumbai • London • Dubai</p>
           <p className="text-[9px] text-primary-gold/50 text-right uppercase tracking-[0.2em] font-bold">AR GLOBAL NETWORK</p>
        </div>
      </section>

      {/* Services Showcase - Premium Horizontal Reveal */}
      <section className="py-16 md:py-24 px-6 lg:px-8 bg-luxury-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggeredContainer}
            className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-8"
          >
            <motion.div variants={fadeInUp} className="max-w-3xl">
              <span className="text-primary-gold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-6 block font-bold">Curated Portfolios</span>
              <h2 className="text-4xl md:text-7xl font-serif font-bold mb-8 leading-tight">
                Our Signature <br />
                <span className="gold-gradient italic font-display">Event Philosophies</span>
              </h2>
              <p className="text-white/40 text-lg md:text-xl font-light italic leading-relaxed">
                Every event is a unique narrative. We provide the visual and strategic dialect to speak directly to your audience's soul.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Link to="/services" className="btn-outline-gold">
                All Collections
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggeredContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
          >
            {[
              { 
                title: 'Royal Weddings', 
                label: 'Heritage & Grandeur',
                desc: 'Transcending conventional celebrations to create monumental family legacies.',
                img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop',
                icon: Star 
              },
              { 
                title: 'Corporate Galas', 
                label: 'Strategic Luxury',
                desc: 'Turning brand objectives into immersive sensory environments.',
                img: 'https://images.unsplash.com/photo-1505373676632-ca8a27f15c32?q=80&w=1746&auto=format&fit=crop',
                icon: Trophy 
              },
              { 
                title: 'A-List Bookings', 
                label: 'Exclusive Talent',
                desc: 'Direct access to global icons and award-winning entertainers.',
                img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop',
                icon: Users 
              },
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="luxury-card overflow-hidden group border-white/5 bg-zinc-900/40 p-3"
              >
                <div className="h-80 relative overflow-hidden rounded-xl">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
                  <div className="absolute top-6 left-6">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary-gold bg-black/40 backdrop-blur-md px-3 py-1 rounded-full">{service.label}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-serif font-bold mb-4">{service.title}</h3>
                  <p className="text-white/40 mb-8 text-sm font-light italic leading-relaxed">{service.desc}</p>
                  <Link to="/services" className="text-primary-gold text-[10px] uppercase tracking-[0.4em] font-bold flex items-center gap-3 group-hover:gap-5 transition-all">
                    Explore Details <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The AR Standard - Split Layout with Parallax */}
      <section className="py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pb-8"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 p-4">
                <img 
                  src="https://images.unsplash.com/photo-1540575861501-7c90b707a27b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Quality Events" 
                  className="w-full h-full object-cover rounded-2xl "
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute bottom-6 right-6 bg-zinc-900 border border-primary-gold/30 p-6 md:p-8 rounded-2xl hidden md:block backdrop-blur-xl">
                <div className="luxury-card p-6 border-none !bg-transparent text-center">
                  <div className="gold-gradient font-serif text-6xl font-bold mb-2">15+</div>
                  <div className="text-white/40 uppercase tracking-[0.4em] text-[10px] font-bold">Years of Heritage</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <span className="text-primary-gold uppercase tracking-[0.4em] text-[10px] mb-6 block font-bold">The Standard</span>
                <h2 className="text-4xl md:text-7xl font-serif font-bold mb-10 leading-tight">Why The <br /><span className="gold-gradient italic font-display">Exquisite Trust Us</span></h2>
                <p className="text-white/40 text-lg leading-relaxed font-light italic">Over a decade of managing the world's most high-stakes celebrations has taught us that perfection is not a goal, but an entry-level requirement.</p>
              </div>
              
              <div className="space-y-10">
                {[
                  { title: 'Global Concierge', desc: 'Curated access to the worlds most exclusive venues and celebrity circles.' },
                  { title: 'Obsessive Quality', desc: 'Precision-engineered logistics where absolute silence is the loudest feature.' },
                  { title: 'Bespoke Identities', desc: 'Every client is a unique aesthetic story waiting to be told through design.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-8 group">
                    <div className="w-14 h-14 rounded-full border border-primary-gold/10 flex items-center justify-center shrink-0 group-hover:border-primary-gold/40 transition-all">
                      <ShieldCheck className="text-primary-gold" size={24} />
                    </div>
                    <div className="border-b border-white/5 pb-8 flex-grow">
                      <h4 className="text-2xl font-serif font-bold mb-3">{item.title}</h4>
                      <p className="text-white/30 text-sm leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-10">
                <Link to="/about" className="btn-outline-gold group gap-3 flex items-center w-fit">
                  Read Our Full Story <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Talent Marquee - Dark & Moody */}
      <section className="py-16 md:py-24 overflow-hidden bg-black/40 border-y border-white/5 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12 flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <span className="text-primary-gold uppercase tracking-[0.4em] text-[10px] mb-4 block font-bold">Network Excellence</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold italic">The Celebrity <span className="gold-gradient">Circle</span></h2>
          </div>
          <div className="text-white/30 text-xs uppercase tracking-[0.5em] font-bold">Unrivaled Access • Global Contacts</div>
        </div>
        
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[
            { img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600&h=800', name: 'Global Vocalist' },
            { img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600&h=800', name: 'Elite MC' },
            { img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=800', name: 'Premium Icon' },
            { img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600&h=800', name: 'Lead Singer' },
            { img: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=600&h=800', name: 'Arena DJ' },
            { img: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=600&h=800', name: 'Gala Performer' },
            { img: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&q=80&w=600&h=800', name: 'Violin Symphony' },
            { img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=600&h=800', name: 'Stage Curator' },
          ].flatMap((item) => [item, item]).map((item, i) => (
            <div key={i} className="w-72 h-[450px] flex-shrink-0 relative group cursor-pointer overflow-hidden rounded-2xl">
              <img 
                src={item.img} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-125 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
              <div className="absolute bottom-10 left-10">
                <p className="text-white font-serif text-2xl mb-2">{item.name}</p>
                <p className="text-primary-gold text-[9px] uppercase tracking-[0.5em] font-bold">A-List Collection</p>
              </div>
              <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                  <Star className="text-primary-gold fill-primary-gold" size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Enquiry Section - Elite Lead Capture */}
      <section className="py-16 md:py-24 px-6 lg:px-8 bg-mesh relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 md:gap-16 items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-6 block italic">Direct Contact</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight italic italic">Book a <br /><span className="gold-gradient font-display italic italic">Consultation</span></h2>
              <p className="text-white/30 text-xl font-light italic leading-relaxed mb-12">
                Begin planning your next grand celebration. Our dedicated team responds to all inquiries within 60 minutes.
              </p>
              <div className="flex gap-12 items-center">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold mb-2">Phone Call</span>
                  <a href="tel:+919731735298" className="text-2xl font-serif text-primary-gold">+91 97317 35298</a>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold mb-2">Email Us</span>
                  <a href="mailto:mandates@arevents.vip" className="text-2xl font-serif text-primary-gold">mandates@arevents.vip</a>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="luxury-card p-8 md:p-12 backdrop-blur-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-gold/5 blur-[80px] -z-10 rounded-full"></div>
              
              <QuickEnquiryForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Inquiry CTA */}
      <section className="py-16 md:py-24 px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto text-center glass-panel rounded-[3rem] p-10 md:p-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-gold/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-gold/5 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <span className="text-primary-gold uppercase tracking-[0.6em] text-[10px] mb-10 block font-bold">Ready To Transcend?</span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight">Evolve Your Next <br /><span className="gold-gradient italic font-display">Grand Event</span></h2>
            <p className="text-white/40 text-lg md:text-xl mb-10 max-w-3xl mx-auto font-light italic leading-relaxed">Our specialists are standing by to curate your architectural event vision into a tangible reality.</p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-10">
              <Link to="/booking" className="btn-gold !px-16 !py-6 text-sm">Request Consultation</Link>
              <div className="flex flex-col items-center md:items-start">
                 <p className="text-[10px] uppercase tracking-widest text-white/30 mb-2">Speak Privately</p>
                 <a href="tel:+919876543210" className="text-xl md:text-2xl font-serif hover:text-primary-gold transition-colors">+91 9876 543 210</a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
