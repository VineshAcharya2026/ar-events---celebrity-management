import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { CELEBRITIES } from '@/src/constants/data';
import { UserCheck, Star, Music, Award, Mic2, Tv, Sparkles, Verified, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { SafeImage } from '@/src/components/ui/SafeImage';

export default function CelebrityManagement() {
  const categories = [
    { name: 'Singers', icon: Music },
    { name: 'Actors', icon: Tv },
    { name: 'Icons', icon: Star },
    { name: 'Curators', icon: Mic2 },
    { name: 'Hosts', icon: Award },
    { name: 'Visionaries', icon: UserCheck },
  ];

  return (
    <div className="page-shell bg-mesh relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-gold/5 blur-[150px] -z-10 rounded-full translate-x-1/4 -translate-y-1/4"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-primary-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-8 block font-display">Global Roster Management</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-none italic italic">The Elite <br /><span className="gold-gradient font-display italic italic">Celebrity Roster</span></h1>
            <p className="text-white/30 text-xl font-light italic max-w-3xl mx-auto leading-relaxed">
              Strategically connecting your events with the most influential personas. From legendary state performances to digital icons.
            </p>
          </motion.div>
        </div>

        {/* Categories - Cinematic Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 mb-16 md:mb-24">
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-6 md:p-8 luxury-card text-center flex flex-col items-center group cursor-pointer relative overflow-hidden backdrop-blur-3xl"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-white/[0.02] p-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                <Sparkles size={12} className="text-primary-gold" />
              </div>
              <div className="w-16 h-16 rounded-2xl border border-white/5 bg-zinc-900/50 flex items-center justify-center text-white/20 group-hover:text-primary-gold group-hover:border-primary-gold/50 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.1)] transition-all duration-700 mb-6 group-hover:scale-110">
                <cat.icon size={28} />
              </div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/20 group-hover:text-white transition-all duration-500">{cat.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Talent Roster - High-End Presentation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
          {CELEBRITIES.map((artist, idx) => {
            const artistRef = useRef(null);
            return (
              <motion.div 
                key={artist.id}
                ref={artistRef}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx % 3 * 0.2 }}
                className="relative aspect-[3/4.5] overflow-hidden rounded-[2.5rem] group border border-white/5 p-4 bg-zinc-900/20 backdrop-blur-3xl"
              >
                <div className="w-full h-full overflow-hidden rounded-[1.8rem] relative">
                  <SafeImage 
                    imageKey={artist.imgKey} 
                    alt={artist.name} 
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[2s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-all duration-700"></div>
                  
                  {/* Artist Info Reveal */}
                  <div className="absolute bottom-10 left-10 right-10 transform translate-y-6 group-hover:translate-y-0 transition-all duration-700">
                    <div className="flex items-center gap-3 mb-4">
                       <span className="text-primary-gold text-[10px] uppercase tracking-[0.4em] font-bold italic font-display">{artist.category}</span>
                       <Verified size={12} className="text-blue-400 fill-blue-400/20" />
                    </div>
                    <h3 className="text-4xl font-serif font-bold mb-8 italic tracking-tight">{artist.name}</h3>
                    <div className="flex items-center gap-6">
                       <Link to="/booking" className="btn-gold !py-3 !px-8 text-[10px] uppercase tracking-widest font-bold flex items-center gap-2">
                         Book Artist <ArrowUpRight size={14} />
                       </Link>
                    </div>
                  </div>
                </div>

                {/* Floating Corner Badge */}
                <div className="absolute top-10 right-10 w-12 h-12 rounded-2xl bg-black/40 backdrop-blur-3xl border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
                   <div className="w-1 h-1 bg-primary-gold rounded-full animate-ping"></div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global Agent Alliances Section */}
        <section className="luxury-card p-12 md:p-32 rounded-[3.5rem] overflow-hidden relative mb-48 backdrop-blur-3xl transition-all duration-1000 hover:border-primary-gold/20">
          <div className="max-w-4xl relative z-10">
            <span className="text-primary-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-8 block italic">Strategic Partnerships</span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-10 italic italic">For Elite <br /><span className="gold-gradient italic italic font-display">Brand Alliances</span></h2>
            <p className="text-white/40 text-xl mb-12 font-light leading-relaxed italic max-w-2xl">
              We specialize in strategic artist-brand collaborations. From major endorsements to exclusive star appearances, our dedicated team manages all negotiations and logistics.
            </p>
            <div className="flex flex-wrap gap-10 items-center">
              <Link to="/contact" className="btn-gold !px-16 !py-5">Start Booking</Link>
              <div className="flex items-center gap-4 text-white/20 text-[10px] uppercase tracking-[0.3em] font-bold">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                 Complete Privacy Guaranteed
              </div>
            </div>
          </div>
          
          {/* Decorative Backdrops */}
          <div className="absolute -right-40 -bottom-40 w-full h-full bg-primary-gold/5 blur-[150px] -z-10 rounded-full"></div>
          <div className="absolute top-12 right-24 opacity-5 hidden lg:block">
             <Star size={300} className="text-primary-gold stroke-1" />
          </div>
        </section>
      </div>
    </div>
  );
}
