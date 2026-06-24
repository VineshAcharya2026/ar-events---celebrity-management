import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Target, Eye, Award, Users, ShieldCheck, Gem, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div className="pt-48 pb-32 bg-mesh overflow-hidden" ref={containerRef}>
      {/* Hero Narrative */}
      <section className="px-6 mb-48 text-center relative">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary-gold/5 blur-[150px] -z-10 rounded-full"></div>
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
           className="max-w-5xl mx-auto"
        >
          <span className="text-primary-gold uppercase tracking-[0.8em] text-[10px] font-bold mb-10 block font-display">The AR Chronicle</span>
          <h1 className="text-7xl md:text-9xl font-serif font-bold mb-12 leading-none italic italic">Architects of <br /><span className="gold-gradient font-display italic italic">Grandeur</span></h1>
          <p className="text-white/30 text-xl font-light leading-relaxed max-w-3xl mx-auto italic mb-16 px-4">
            Forging legacies since 2014. AR Events & Celebrity Management is a specialist board dedicated to the curation of uncompromising luxury and absolute event success.
          </p>
          <div className="flex justify-center flex-col items-center gap-6">
             <div className="w-[1px] h-32 bg-gradient-to-b from-primary-gold/0 via-primary-gold/50 to-primary-gold/0"></div>
             <span className="text-[10px] uppercase tracking-[0.5em] text-primary-gold/50 font-bold">Descend Into Our Story</span>
          </div>
        </motion.div>
      </section>

      {/* Philosophy & Vision - Cinematic Stagger */}
      <section className="max-w-7xl mx-auto px-6 mb-64">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-primary-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-8 block italic font-display">The Founding Philosophy</p>
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-10 leading-tight italic italic">A Passion <br /><span className="gold-gradient font-display">For Perfection</span></h2>
            <p className="text-white/40 text-xl leading-relaxed mb-12 font-light italic">
              We operate under the conviction that true luxury is found in the unseen. It is the seamless coordination of details, executed with absolute professional precision.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="luxury-card p-10 backdrop-blur-3xl border border-white/5 group hover:border-primary-gold/20 transition-all duration-700">
                 <Target className="text-primary-gold mb-6 group-hover:scale-110 transition-transform" size={40} />
                 <h4 className="text-2xl font-serif font-bold mb-4 italic italic">The Mission</h4>
                 <p className="text-white/30 text-[11px] leading-relaxed uppercase tracking-[0.2em] font-bold">To set global benchmarks in event creation through stellar planning and celebrity management.</p>
              </div>
              <div className="luxury-card p-10 backdrop-blur-3xl border border-white/5 group hover:border-primary-gold/20 transition-all duration-700">
                 <Eye className="text-primary-gold mb-6 group-hover:scale-110 transition-transform" size={40} />
                 <h4 className="text-2xl font-serif font-bold mb-4 italic italic">The Vision</h4>
                 <p className="text-white/30 text-[11px] leading-relaxed uppercase tracking-[0.2em] font-bold">To remain the preferred sanctuary for HNWIs and global icons seeking absolute event brilliance.</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            style={{ y }}
            className="relative"
          >
             <div className="aspect-[4/5] bg-zinc-900 overflow-hidden rounded-[3rem] p-4 border border-white/10 backdrop-blur-3xl">
                <img 
                   src="https://images.unsplash.com/photo-1540575861501-7c90b707a27b?auto=format&fit=crop&q=80" 
                   className="w-full h-full object-cover grayscale opacity-40 rounded-[2rem] hover:grayscale-0 hover:opacity-80 transition-all duration-1000" 
                   alt="Legacy" 
                   referrerPolicy="no-referrer" 
                />
             </div>
             <div className="absolute -bottom-16 -right-16 md:block hidden animate-float">
                <div className="luxury-card p-12 rounded-[2.5rem] bg-zinc-900 border border-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.8)]">
                    <Award className="text-primary-gold mb-6" size={48} />
                    <h4 className="text-4xl font-serif font-bold gold-gradient mb-2 italic">150+</h4>
                    <p className="text-white/30 text-[10px] uppercase tracking-[0.5em] font-bold">Global Events</p>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Institutional Values - Staggered Grid */}
      <section className="py-48 px-6 relative">
        <div className="absolute inset-0 bg-primary-gold/[0.02] -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
             <span className="text-primary-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-8 block font-display">Institutional Ethics</span>
             <h2 className="text-5xl md:text-7xl font-serif font-bold italic italic italic">Our Core <span className="gold-gradient italic font-display italic">Pillars</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
             {[
               { icon: ShieldCheck, title: 'Absolute Discretion', desc: 'Working with UHNWIs and global icons requires the highest level of privacy and absolute professional discretion.' },
               { icon: Gem, title: 'Uncompromising Scarcity', desc: 'We only engage with the worlds most refined partners and high-tier luxury hospitality providers.' },
               { icon: Users, title: 'Human Resonance', desc: 'Beyond the complexity, we value the intellectual synergy and absolute trust built with every client.' },
             ].map((val, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="text-center group p-10 rounded-[3rem] hover:bg-white/[0.02] transition-colors duration-700"
                >
                   <div className="w-24 h-24 rounded-3xl bg-zinc-900/50 border border-white/5 flex items-center justify-center text-primary-gold mx-auto mb-10 group-hover:bg-primary-gold group-hover:text-black hover:shadow-[0_0_50px_rgba(212,175,55,0.2)] transition-all duration-700">
                      <val.icon size={40} />
                   </div>
                   <h4 className="text-3xl font-serif font-bold mb-6 italic italic group-hover:gold-gradient transition-all">{val.title}</h4>
                   <p className="text-white/30 text-lg leading-relaxed font-light italic px-6">{val.desc}</p>
                </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Global Reach Call-out */}
      <section className="py-48 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto luxury-card p-24 rounded-[4rem] relative overflow-hidden backdrop-blur-3xl group"
          >
             <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary-gold/5 blur-[120px] rounded-full group-hover:bg-primary-gold/10 transition-colors duration-1000"></div>
             
             <Sparkles className="text-primary-gold mx-auto mb-10 animate-pulse" size={48} />
             <h2 className="text-4xl md:text-6xl font-serif font-bold mb-10 leading-tight italic">Evolving the Era of <br /><span className="gold-gradient font-display italic">Elite Experiences</span></h2>
             <p className="text-white/40 text-xl font-light italic mb-16 max-w-2xl mx-auto">From Mumbai corporate suites to Mediterranean private decks, our influence knows no boundaries.</p>
             <div className="flex flex-wrap justify-center gap-8">
                <button className="btn-gold !px-12 flex items-center gap-4 group/btn">
                   Request Portfolio <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                </button>
             </div>
          </motion.div>
      </section>
    </div>
  );
}
