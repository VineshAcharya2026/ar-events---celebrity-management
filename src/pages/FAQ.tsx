import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus, HelpCircle, Sparkles, MessageCircleCode, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { contactWhatsAppHref } from '@/src/lib/contact';

const faqs = [
  {
    q: "How early should we book AR Events for a premium wedding?",
    a: "For royal destination weddings and large-scale celebrations, we recommend booking at least 8 to 12 months in advance. This ensures availability of exclusive venues and top-tier global stars."
  },
  {
    q: "Do you manage international celebrity bookings?",
    a: "Yes, we handle end-to-end logistics for international talents including visas, travel riders, and secure logistics. Our global network allows us to coordinate with agencies worldwide."
  },
  {
    q: "What is your pricing structure for corporate events?",
    a: "We offer Silver, Gold, and Elite tiers with custom quotations styled perfectly for your company's product launches, conferences, or award shows."
  },
  {
    q: "Can we request a custom celebrity roster for activations?",
    a: "Absolutely. We specialize in strategic talent matching. Based on your brand values, we curate a custom list of influencers and celebrities for your campaign."
  },
  {
    q: "Do you handle destination management outside India?",
    a: "Yes, AR Events has a dedicated International Desk. We have executed luxury events in Dubai, Singapore, Italy, and Thailand, managing local vendor coordination in every host nation."
  },
  {
    q: "What is your refund policy for event cancellations?",
    a: "Refund policies vary based on the event and timing. Initial deposits are generally non-refundable due to vendor commitments. Detailed terms are provided in the service agreement signed at the time of booking."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="page-shell bg-mesh relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary-gold/5 blur-[150px] -z-10 rounded-full"></div>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-primary-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-8 block font-display">Frequently Asked Questions</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-none italic italic">Common <br /><span className="gold-gradient font-display italic italic">Questions</span></h1>
            <p className="text-white/30 text-xl font-light italic max-w-2xl mx-auto leading-relaxed">
              Answers to our most common questions about planning, bookings, and luxury event coordination.
            </p>
          </motion.div>
        </div>

        <div className="space-y-4 mb-12 md:mb-16">
          {faqs.map((faq, idx) => (
            <motion.div 
               key={idx}
               initial={{ opacity: 0, scale: 0.98 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
               className={cn(
                  "luxury-card overflow-hidden border transition-all duration-700",
                  openIndex === idx ? "border-primary-gold/30 bg-white/[0.05]" : "border-white/5 bg-zinc-900/20"
               )}
            >
               <button 
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full px-10 py-8 flex items-center justify-between text-left group"
               >
                  <div className="flex items-center gap-6">
                     <span className={cn(
                        "text-[10px] font-bold transition-all duration-700",
                        openIndex === idx ? "text-primary-gold" : "text-white/20"
                     )}>
                        0{idx + 1}
                     </span>
                     <span className={cn(
                        "text-xl md:text-2xl font-serif font-bold transition-all duration-700 italic",
                        openIndex === idx ? "text-white" : "text-white/60 group-hover:text-white"
                     )}>
                        {faq.q}
                     </span>
                  </div>
                  <div className={cn(
                    "shrink-0 transition-transform duration-700 flex items-center justify-center w-10 h-10 rounded-full border border-white/10",
                    openIndex === idx ? "rotate-45 border-primary-gold/30 text-primary-gold" : "rotate-0 text-white/20 group-hover:text-white group-hover:border-white/30"
                  )}>
                     <Plus size={20} />
                  </div>
               </button>
               <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-10 pb-8 text-white/40 text-base leading-relaxed font-light italic border-t border-white/5 pt-6">
                         {faq.a}
                         <div className="mt-8 flex items-center gap-4 text-primary-gold/30">
                            <Sparkles size={14} />
                            <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Absolute Professional Precision</span>
                         </div>
                      </div>
                    </motion.div>
                  )}
               </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Concierge Support - Elite Branding */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="luxury-card p-8 md:p-12 rounded-[2.5rem] text-center relative overflow-hidden backdrop-blur-3xl group"
        >
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary-gold/5 blur-[100px] -z-10 rounded-full group-hover:bg-primary-gold/10 transition-colors duration-1000"></div>
           
           <div className="relative z-10">
              <MessageCircleCode size={48} className="text-primary-gold mx-auto mb-10 group-hover:scale-110 transition-transform duration-700" />
              <h4 className="text-3xl md:text-5xl font-serif font-bold mb-8 italic italic">Still Have <span className="gold-gradient italic italic font-display">Inquiries?</span></h4>
              <p className="text-white/30 text-xl font-light italic mb-12 max-w-xl mx-auto">Our dedicated team is available 24/7 to assist with your specific events and queries.</p>
              <button 
                onClick={() => window.open(contactWhatsAppHref, '_blank')}
                className="btn-gold !px-16 flex items-center gap-4 mx-auto group/btn"
              >
                 Speak With Specialist <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
              </button>
           </div>
        </motion.div>
      </div>
    </div>
  );
}
