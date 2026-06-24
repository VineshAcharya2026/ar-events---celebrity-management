import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { Send, Calendar, Users, MapPin, DollarSign, UserCheck, FileText, CheckCircle2, ChevronRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { handleFirestoreError, OperationType } from '@/src/lib/firestoreUtils';
import { redirectToWhatsApp } from '@/src/lib/whatsapp';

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
    } catch (err) {
      console.error('Firestore submission failed:', err);
      // We proceed to WhatsApp anyway as requested: "submission must never fail"
    }
    
    // Always Redirect to WhatsApp
    redirectToWhatsApp({
      ...formData,
      source: 'Detailed Booking Form'
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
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
      <div className="min-h-screen pt-48 px-6 text-center bg-mesh">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-3xl mx-auto glass-panel p-20 rounded-[3rem] border-primary-gold/20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-gold/10 blur-[100px] rounded-full"></div>
          <div className="w-24 h-24 bg-primary-gold rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(212,175,55,0.4)]">
            <CheckCircle2 className="text-luxury-black" size={48} />
          </div>
          <h2 className="text-5xl font-serif font-bold mb-8 italic">Inquiry <span className="gold-gradient">Received</span></h2>
          <p className="text-white/40 text-xl font-light italic mb-12 leading-relaxed">Your inquiry has been successfully received. We will contact you within the next hour for a priority consultation.</p>
          <button onClick={() => { setIsSubmitted(false); setCurrentStep(1); }} className="btn-gold !px-12">Go Back Home</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-48 pb-32 px-6 md:px-0 bg-mesh relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-gold/5 blur-[150px] rounded-full -z-10"></div>
      
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, tracking: '0.2em' }}
            animate={{ opacity: 1, tracking: '0.6em' }}
            className="text-primary-gold uppercase text-[10px] font-bold mb-8 block"
          >
            Event Registration
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 italic italic">Book Your <span className="gold-gradient font-display">Event</span></h1>
          <p className="text-white/30 text-xl font-light italic max-w-2xl mx-auto">A meticulous approach to gathering your event vision, ensuring a tailored plan for your event.</p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center items-center gap-4 mb-20">
           {[1, 2, 3].map((step) => (
             <React.Fragment key={step}>
                <div 
                  className={cn(
                    "w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-500",
                    currentStep >= step ? "border-primary-gold bg-primary-gold text-black shadow-[0_0_20px_rgba(212,175,55,0.3)]" : "border-white/10 text-white/20"
                  )}
                >
                  <span className="text-sm font-bold font-serif">{step}</span>
                </div>
                {step < 3 && <div className={cn("w-12 h-[1px]", currentStep > step ? "bg-primary-gold" : "bg-white/10")}></div>}
             </React.Fragment>
           ))}
        </div>

        <motion.form 
          initial="hidden"
          animate="show"
          variants={fadeInUp}
          onSubmit={handleSubmit}
          className="luxury-card p-10 md:p-20 relative overflow-hidden backdrop-blur-3xl"
        >
          {error && (
            <div className="mb-12 p-6 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-2xl italic">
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
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Full Name *</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10"
                      placeholder="Enter Full Name"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Company Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10"
                      placeholder="Company Name (Optional)"
                      value={formData.companyName}
                      onChange={e => setFormData({...formData, companyName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Phone Number *</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10"
                      placeholder="+91 ...."
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Email Address *</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10"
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
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Event Type *</label>
                    <select 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all appearance-none cursor-pointer"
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
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Event Date</label>
                    <input 
                      type="date" 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all"
                      value={formData.eventDate}
                      onChange={e => setFormData({...formData, eventDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Estimated Guests</label>
                    <input 
                      type="number" 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10"
                      placeholder="Anticipated Guest Count"
                      value={formData.guestCount}
                      onChange={e => setFormData({...formData, guestCount: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-primary-gold/50 font-bold ml-1">Estimated Budget</label>
                    <select 
                      className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all appearance-none cursor-pointer"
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
                    className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-serif text-white focus:border-primary-gold outline-none transition-all placeholder:text-white/10"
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

          <div className="mt-24 border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-left w-full md:w-1/2">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/20 font-bold mb-2">Confidentiality Assured</p>
                <p className="text-[9px] text-white/10 leading-relaxed font-light">All inquiry data is encrypted and handled securely. We operate with complete professional privacy and discretion.</p>
            </div>
            
            <div className="flex gap-6 w-full md:w-auto justify-end">
              {currentStep > 1 && (
                <button 
                  type="button"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="px-10 py-5 border border-white/10 text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-white/5 transition-all"
                >
                  Back
                </button>
              )}
              <button 
                disabled={isSubmitting}
                className="btn-gold !px-16 flex items-center gap-4 group"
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
