import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, PlayCircle, BadgeCheck, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useState } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Rohit Sharma',
    position: 'CEO, Tech Alpha',
    type: 'Corporate Event',
    content: "The level of precision AR Events brings to the table is unmatched. Our global launch was not just an event; it was an incredible experience that redefined our brand's luxury positioning and set a new benchmark.",
    rating: 5,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 2,
    name: 'Anjali Deshmukh',
    position: 'Private Host',
    type: 'Majestic Wedding',
    content: "Our destination wedding in Udaipur felt like a dream realized. The celebrity management team booked our favorite artists seamlessly. Every micro-detail was dripping with elegance and absolute professionalism.",
    rating: 5,
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 3,
    name: 'Vikram Singh',
    position: 'Brand Director, LVMH',
    type: 'Brand Event',
    content: "Managing a store launch with over 100 influencers and 10 A-list celebrities seemed impossible. AR Events handled it with zero friction. Truly the gold standard of luxury event management in India.",
    rating: 5,
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100'
  },
];

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="page-shell bg-mesh relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-primary-gold/5 blur-[150px] rounded-full -translate-x-1/2 -z-10 animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-primary-gold uppercase tracking-[0.8em] text-[10px] font-bold mb-10 block font-display">Client Stories</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 italic italic leading-none">Voices of <br /><span className="gold-gradient font-display italic italic uppercase">Excellence</span></h1>
            <p className="text-white/30 text-xl font-light italic max-w-2xl mx-auto leading-relaxed">
              Testaments to a decade of crafting masterpieces for the world's most discerning individuals and global corporate partners.
            </p>
          </motion.div>
        </div>

        {/* Video Testimonials - Cinematic Gallery */}
        <section className="mb-16 md:mb-24 relative">
           <div className="flex items-center gap-6 mb-16">
              <div className="w-12 h-[1px] bg-primary-gold/30"></div>
              <h2 className="text-4xl font-serif font-bold italic">Cinematic <span className="gold-gradient font-display italic">Archives</span></h2>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {[1, 2].map((i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative rounded-[3rem] overflow-hidden group luxury-card p-4 bg-zinc-900/20 backdrop-blur-3xl border border-white/5"
                 >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[2.2rem]">
                       <img 
                         src={`https://images.unsplash.com/photo-1540575861501-7c90b707a27b?q=80&w=2070&auto=format&fit=crop`} 
                         className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2s]" 
                         alt="Video testimonial" 
                         referrerPolicy="no-referrer" 
                       />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <motion.button 
                            whileHover={{ scale: 1.1 }}
                            className="w-24 h-24 rounded-full bg-primary-gold/10 backdrop-blur-3xl border border-primary-gold/20 flex items-center justify-center text-primary-gold group-hover:bg-primary-gold group-hover:text-black transition-all duration-700"
                          >
                             <PlayCircle size={40} className="fill-current" />
                          </motion.button>
                       </div>
                       <div className="absolute bottom-12 left-12 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                          <div className="flex items-center gap-2 mb-3">
                             <Sparkles size={12} className="text-primary-gold" />
                             <span className="text-primary-gold text-[10px] uppercase tracking-[0.4em] font-bold italic">Recap 2024</span>
                          </div>
                          <h4 className="text-4xl font-serif font-bold italic italic tracking-tight">Royal Celebration Recap</h4>
                       </div>
                    </div>

                    {/* Floating Statistics Badge */}
                    <div className="absolute top-10 right-10 flex gap-4">
                       <div className="bg-black/60 backdrop-blur-3xl border border-white/10 px-6 py-3 rounded-2xl flex items-center gap-3">
                          <BadgeCheck size={16} className="text-primary-gold" />
                          <span className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Verified Production</span>
                       </div>
                    </div>
                 </motion.div>
              ))}
           </div>
        </section>

        {/* Written Testimonials - High-End Mosaic */}
        <section className="mb-16 md:mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="luxury-card p-12 flex flex-col relative overflow-hidden backdrop-blur-3xl hover:border-primary-gold/20 transition-all duration-1000 group"
              >
                <div className="absolute -top-10 -right-10 opacity-[0.05] group-hover:opacity-[0.15] transition-opacity duration-1000">
                   <Quote size={180} className="text-primary-gold" />
                </div>
                
                <div className="flex gap-2 mb-10">
                   {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="text-primary-gold fill-primary-gold/40 group-hover:fill-primary-gold transition-colors duration-700" />
                   ))}
                </div>
                
                <p className="text-white/40 text-xl mb-16 italic font-light italic leading-relaxed flex-grow relative z-10 group-hover:text-white/80 transition-colors duration-1000">
                  "{t.content}"
                </p>
                
                <div className="flex items-center gap-6 pt-12 border-t border-white/5 group-hover:border-primary-gold/10 transition-colors duration-1000">
                   <div className="w-16 h-16 rounded-[1.2rem] overflow-hidden border border-white/10 group-hover:border-primary-gold/40 transition-colors duration-1000 p-1 bg-zinc-900">
                      <img src={t.img} alt={t.name} className="w-full h-full object-cover rounded-[0.8rem]" referrerPolicy="no-referrer" />
                   </div>
                   <div>
                      <h4 className="text-2xl font-serif font-bold italic group-hover:gold-gradient transition-all">{t.name}</h4>
                      <p className="text-[10px] uppercase tracking-[0.4em] text-white/20 font-bold mt-2">{t.position}</p>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Global Trust Board - Executive Layout */}
        <section className="pt-32 border-t border-white/5 text-center relative">
           <div className="max-w-3xl mx-auto mb-20">
              <span className="text-primary-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-6 block">Corporate Partners</span>
              <h3 className="text-4xl font-serif font-bold italic mb-8">Trusted by Global <br />Institutions & <span className="gold-gradient italic font-display">Royalty</span></h3>
           </div>
           
           <div className="flex flex-wrap justify-center gap-20 md:gap-40 opacity-20 hover:opacity-100 transition-all duration-[2s]">
              {['FORBES', 'VOGUE', 'MARRIOTT', 'HYATT', 'TAJ'].map((brand) => (
                 <span 
                   key={brand} 
                   className="text-4xl font-serif font-black tracking-tighter hover:text-primary-gold transition-colors duration-700 cursor-none select-none"
                 >
                   {brand}
                 </span>
              ))}
           </div>

           {/* Call to Action */}
           <div className="mt-48">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="btn-gold !px-20 !py-6 flex items-center gap-6 mx-auto group"
              >
                 Book Your Event <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform duration-700" />
              </motion.button>
           </div>
        </section>
      </div>
    </div>
  );
}
