import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { SERVICES } from '@/src/constants/data';
import { Check, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/src/components/ui/SafeImage';

export default function Services() {
  return (
    <div className="page-shell bg-mesh">
      {/* Header */}
      <section className="mb-16 md:mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <span className="text-primary-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-8 block">Our Services</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-none tracking-tighter italic">
            Masters of <br />
            <span className="gold-gradient italic font-display">Grandeur</span>
          </h1>
          <p className="text-white/40 text-xl md:text-2xl font-light italic leading-relaxed max-w-2xl mx-auto">
            From majestic royal ceremonies to high-stakes corporate environments, we redefine the architecture of celebration.
          </p>
        </motion.div>
      </section>

      {/* Services List */}
      <div className="space-y-24">
        {SERVICES.map((service, idx) => {
          const sectionRef = useRef(null);
          const { scrollYProgress } = useScroll({
            target: sectionRef,
            offset: ["start end", "end start"]
          });
          
          const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
          const textY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

          return (
            <section key={service.id} ref={sectionRef} className="max-w-7xl mx-auto relative">
              <div className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 md:gap-16 items-center`}>
                {/* Image Side with Parallax */}
                <div className="w-full lg:w-1/2 relative group">
                  <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/5 p-4 bg-zinc-900/20 backdrop-blur-3xl shadow-2xl">
                    <motion.div style={{ y: imageY }} className="w-full h-[120%] -translate-y-[10%]">
                      <SafeImage 
                        imageKey={service.imageKey} 
                        alt={service.title} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  </div>
                  
                  {/* Ornamental elements */}
                  <div className={`absolute bottom-6 ${idx % 2 === 0 ? 'right-6' : 'left-6'} w-48 h-48 border border-primary-gold/10 rounded-full hidden lg:flex items-center justify-center`}>
                     <div className="w-36 h-36 border border-primary-gold/5 rounded-full animate-pulse-slow"></div>
                  </div>
                  
                  <div className={`absolute top-6 ${idx % 2 === 0 ? 'left-6' : 'right-6'} bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-2xl hidden lg:block`}>
                     <p className="text-[10px] uppercase tracking-[0.4em] text-primary-gold font-bold mb-2">Signature Series</p>
                     <p className="text-xl font-serif italic font-display">Collection 0{idx + 1}</p>
                  </div>
                </div>

                {/* Content Side */}
                <motion.div style={{ y: textY }} className="w-full lg:w-1/2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-8 h-[1px] bg-primary-gold"></div>
                    <span className="text-primary-gold uppercase tracking-[0.4em] text-[10px] font-bold italic">{service.tagline}</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-serif font-bold mb-10 leading-tight italic">{service.title}</h2>
                  <p className="text-white/40 mb-12 text-xl font-light leading-relaxed italic">{service.description}</p>

                  {service.packages && (
                    <div className="grid grid-cols-1 gap-8 mb-16">
                      {service.packages.map((pkg, pIdx) => (
                        <motion.div 
                          key={pIdx} 
                          whileHover={{ x: 10 }}
                          className="p-10 bg-zinc-900/40 border border-white/5 rounded-3xl hover:border-primary-gold/30 hover:bg-zinc-800/40 transition-all group/pkg"
                        >
                          <div className="flex justify-between items-start mb-8">
                            <div>
                               <h4 className="text-3xl font-serif font-bold mb-2 font-display italic transition-colors group-hover/pkg:text-primary-gold">{pkg.name}</h4>
                               <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold">Premier Selection</p>
                            </div>
                            <div className="text-right">
                              <span className="text-lg text-primary-gold font-bold tracking-tighter">{pkg.price}</span>
                              <p className="text-[9px] text-white/20 uppercase tracking-widest mt-1">Starting Price</p>
                            </div>
                          </div>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                            {pkg.features.map((feat, fIdx) => (
                              <li key={fIdx} className="flex gap-4 items-start text-xs text-white/40 group-hover/pkg:text-white/60 transition-colors">
                                <Star size={12} className="text-primary-gold shrink-0 mt-0.5 fill-primary-gold/20" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-8 items-center pt-8">
                    <Link to="/booking" className="btn-gold !px-12">Book Service</Link>
                    <Link to="/contact" className="group flex items-center gap-4 uppercase tracking-[0.4em] text-[10px] font-bold text-white/40 hover:text-white transition-all">
                      View Portfolio <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform text-primary-gold" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Finishing Note */}
      <section className="py-16 md:py-24 text-center border-t border-white/5 mt-16">
         <div className="max-w-3xl mx-auto">
            <span className="text-primary-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-10 block">Global Reach</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold italic mb-8">Available For <span className="gold-gradient">Worldwide Events</span></h2>
            <p className="text-white/30 text-lg md:text-xl font-light italic leading-relaxed">
              Our presence extends beyond borders. From the palaces of Rajasthan to the skyscrapers of Dubai, we bring AR's signature style to any location in the world.
            </p>
         </div>
      </section>
    </div>
  );
}
