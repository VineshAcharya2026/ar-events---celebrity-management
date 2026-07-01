import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { Send, Calendar, Users, MapPin, DollarSign, UserCheck, FileText, CheckCircle2, ChevronRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { redirectToWhatsApp } from '@/src/lib/whatsapp';
import { ContactInfo } from '@/src/components/ui/ContactInfo';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    eventDate: '',
    location: '',
    guestCount: '',
    budget: '',
    services: [] as string[],
    celebrityRequirement: '',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        status: 'New',
        createdAt: serverTimestamp(),
      });
      redirectToWhatsApp({
        ...formData,
        source: 'Detailed Booking Form'
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Firestore submission failed:', err);
      setError('Unable to submit booking. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[60vh] page-shell text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto luxury-card p-10"
        >
          <div className="w-14 h-14 bg-primary-gold rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="text-luxury-black" size={28} />
          </div>
          <h2 className="text-2xl font-serif font-bold mb-4">Inquiry <span className="gold-gradient">Received</span></h2>
          <p className="text-white/40 text-sm mb-6">We'll contact you within the next hour for a consultation.</p>
          <button onClick={() => { setIsSubmitted(false); setCurrentStep(1); }} className="btn-gold">Go Back Home</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <span className="section-label">Event Registration</span>
          <h1 className="section-heading">Book Your <span className="gold-gradient italic">Event</span></h1>
          <p className="text-white/40 text-sm max-w-md mx-auto mt-2">Share your vision and we'll craft a tailored plan.</p>
        </div>

        <div className="flex justify-center items-center gap-3 mb-8">
           {[1, 2, 3].map((step) => (
             <React.Fragment key={step}>
                <div 
                  className={cn(
                    "w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold transition-all",
                    currentStep >= step ? "border-primary-gold bg-primary-gold text-black" : "border-white/10 text-white/25"
                  )}
                >
                  {step}
                </div>
                {step < 3 && <div className={cn("w-8 h-px", currentStep > step ? "bg-primary-gold" : "bg-white/10")} />}
             </React.Fragment>
           ))}
        </div>

        <motion.form 
          initial="hidden"
          animate="show"
          variants={fadeInUp}
          onSubmit={handleSubmit}
          className="luxury-card p-6 md:p-8"
        >
          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg">
              {error}
            </div>
          )}

          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Full Name *</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/20"
                      placeholder="Enter Full Name"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Company Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/20"
                      placeholder="Company Name (Optional)"
                      value={formData.companyName}
                      onChange={e => setFormData({...formData, companyName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Phone Number *</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/20"
                      placeholder="+91 ...."
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Email Address *</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/20"
                      placeholder="client@example.com"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Event Type *</label>
                    <select 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none appearance-none cursor-pointer"
                      value={formData.eventType}
                      onChange={e => setFormData({...formData, eventType: e.target.value})}
                    >
                      <option className="bg-zinc-900 border-none">Wedding</option>
                      <option className="bg-zinc-900">Corporate Event</option>
                      <option className="bg-zinc-900">Celebrity Show</option>
                      <option className="bg-zinc-900">Private Party</option>
                      <option className="bg-zinc-900">Live Concert</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Event Date</label>
                    <input 
                      type="date" 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none"
                      value={formData.eventDate}
                      onChange={e => setFormData({...formData, eventDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Estimated Guests</label>
                    <input 
                      type="number" 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/20"
                      placeholder="Anticipated Guest Count"
                      value={formData.guestCount}
                      onChange={e => setFormData({...formData, guestCount: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-primary-gold/60 font-semibold">Estimated Budget</label>
                    <select 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none appearance-none cursor-pointer"
                      value={formData.budget}
                      onChange={e => setFormData({...formData, budget: e.target.value})}
                    >
                      <option value="" className="bg-zinc-900">Select Range</option>
                      <option className="bg-zinc-900">₹10 Lakhs - ₹50 Lakhs</option>
                      <option className="bg-zinc-900">₹50 Lakhs - ₹1 Crore</option>
                      <option className="bg-zinc-900">₹1 Crore - ₹5 Crores</option>
                      <option className="bg-zinc-900">₹5 Crores+</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-20"
              >
                <div>
                  <label className="text-[10px] uppercase tracking-[0.5em] text-primary-gold/50 font-bold ml-1 block mb-10 text-center">Services Needed</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {['Decor', 'Catering', 'Celebrity', 'Audio/Video', 'PR & Media', 'Invites', 'Photography', 'Venue'].map((service) => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => handleServiceToggle(service)}
                        className={cn(
                          "px-6 py-4 rounded-2xl border text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-500",
                          formData.services.includes(service)
                            ? "bg-primary-gold text-black border-primary-gold shadow-[0_0_30px_rgba(212,175,55,0.2)]"
                            : "bg-white/5 border-white/5 text-white/30 hover:border-white/20"
                        )}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Celebrity & Talent Preferences</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-white/10 py-2 text-sm text-white focus:border-primary-gold outline-none placeholder:text-white/20"
                    placeholder="Specific Artists or Performances"
                    value={formData.celebrityRequirement}
                    onChange={e => setFormData({...formData, celebrityRequirement: e.target.value})}
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Brief Description</label>
                  <textarea 
                    rows={2}
                    className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all resize-none placeholder:text-white/10"
                    placeholder="Tell us about the atmosphere you wish to curate..."
                    value={formData.notes}
                    onChange={e => setFormData({...formData, notes: e.target.value})}
                  ></textarea>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <ContactInfo variant="inline" showAddress={false} className="text-left" />
            <div className="flex gap-3 w-full md:w-auto justify-end">
              {currentStep > 1 && (
                <button 
                  type="button"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="px-5 py-2 border border-white/10 text-[10px] uppercase tracking-wider font-semibold rounded-lg hover:bg-white/5 transition-all"
                >
                  Back
                </button>
              )}
              <button 
                disabled={isSubmitting}
                className="btn-gold flex items-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    {currentStep === 3 ? "Submit Inquiry" : "Next Step"}
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
