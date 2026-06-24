import { motion, AnimatePresence } from 'motion/react';
import { Camera, Play, Eye, Share2, Instagram } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filters = ['All', 'Weddings', 'Corporate', 'Celebrity', 'Concerts'];
  
  const items = [
    { id: 1, type: 'Weddings', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800&h=1200', title: 'Royal Udaipur Wedding', size: 'tall' },
    { id: 2, type: 'Corporate', img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800&h=600', title: 'Global Tech Launch', size: 'small' },
    { id: 3, type: 'Celebrity', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800&h=600', title: 'Bollywood Gala Night', size: 'small' },
    { id: 4, type: 'Concerts', img: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=1200&h=600', title: 'Live Arena Mumbai', size: 'wide' },
    { id: 5, type: 'Weddings', img: 'https://images.unsplash.com/photo-1519225495810-7517c319b53e?auto=format&fit=crop&q=80&w=800&h=600', title: 'Dubai Destination Elite', size: 'small' },
    { id: 6, type: 'Corporate', img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800&h=600', title: 'Luxury Brand Reveal', size: 'small' },
    { id: 7, type: 'Celebrity', img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800&h=1200', title: 'Cannes After Party', size: 'tall' },
    { id: 8, type: 'Concerts', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800&h=600', title: 'Techno Night Delhi', size: 'small' },
  ];

  const filteredItems = activeFilter === 'All' ? items : items.filter(item => item.type === activeFilter);

  return (
    <div className="page-shell bg-mesh">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-8 block font-display">Event Portfolios</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-none italic italic">Visual <br /><span className="gold-gradient font-display italic italic">Gallery</span></h1>
            <p className="text-white/30 text-xl font-light italic max-w-2xl mx-auto">A curation of our most beautiful moments, where visual storytelling meets absolute perfection.</p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 md:mb-16">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-10 py-3 rounded-2xl text-[10px] uppercase tracking-[0.3em] font-bold border transition-all duration-700 relative overflow-hidden group",
                activeFilter === filter 
                  ? "bg-primary-gold border-primary-gold text-luxury-black shadow-[0_0_30px_rgba(212,175,55,0.2)]" 
                  : "bg-white/5 border-white/5 text-white/40 hover:border-white/20 hover:text-white"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid */}
        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-8 mb-16 md:mb-24 space-y-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                key={item.id}
                className="break-inside-avoid group relative overflow-hidden rounded-[2rem] cursor-none border border-white/5 p-3 bg-zinc-900/20 backdrop-blur-3xl shadow-2xl"
              >
                <div className="relative overflow-hidden rounded-[1.5rem]">
                   <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-auto object-cover transition-all duration-[2s] group-hover:scale-110 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10 transform translate-y-4 group-hover:translate-y-0">
                    <div className="flex items-center gap-3 mb-4">
                       <div className="w-6 h-[1px] bg-primary-gold"></div>
                       <span className="text-primary-gold text-[10px] uppercase tracking-widest font-bold font-display">{item.type}</span>
                    </div>
                    <h3 className="text-3xl font-serif font-bold mb-6 italic">{item.title}</h3>
                    <div className="flex items-center gap-6">
                       <button className="flex items-center gap-2 text-white/40 hover:text-white text-[10px] uppercase tracking-widest font-bold transition-colors">
                          <Eye size={16} className="text-primary-gold" /> View
                       </button>
                       <button className="flex items-center gap-2 text-white/40 hover:text-white text-[10px] uppercase tracking-widest font-bold transition-colors">
                          <Share2 size={16} className="text-primary-gold" /> Share
                       </button>
                    </div>
                  </div>
                </div>

                {/* Corner Accents */}
                <div className="absolute top-8 right-8 w-12 h-12 rounded-2xl bg-black/40 backdrop-blur-2xl border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
                    <Camera size={20} className="text-primary-gold" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Cinematic Video Showcase Section */}
        <section className="py-32 border-t border-white/5 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary-gold/5 blur-[150px] -z-10 rounded-full"></div>
          
          <div className="text-center mb-20">
             <span className="text-primary-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-6 block">Moving Narrative</span>
             <h2 className="text-4xl md:text-6xl font-serif font-bold italic italic mb-8">Cinematic <span className="gold-gradient italic italic font-display">Archives</span></h2>
          </div>

          <div className="aspect-[21/9] w-full luxury-card overflow-hidden relative group p-6 backdrop-blur-3xl">
             <div className="w-full h-full overflow-hidden rounded-[2.5rem] relative">
                <img 
                  src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80" 
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-all duration-[30s]" 
                  alt="Video Reel" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      className="w-32 h-32 rounded-full bg-primary-gold/10 backdrop-blur-3xl border border-primary-gold/20 flex items-center justify-center text-primary-gold relative group/btn"
                    >
                       <div className="absolute inset-0 rounded-full border border-primary-gold/10 animate-ping"></div>
                       <Play size={48} fill="currentColor" className="ml-2 group-hover/btn:scale-110 transition-transform" />
                    </motion.button>
                </div>
                <div className="absolute bottom-16 left-16 text-left hidden lg:block">
                    <div className="flex items-center gap-4 mb-4">
                       <Instagram size={20} className="text-primary-gold" />
                       <span className="text-primary-gold uppercase tracking-[0.5em] text-[10px] font-bold">@AREVENTS.OFFICIAL</span>
                    </div>
                    <h4 className="text-4xl font-serif font-bold italic italic font-display">Event Showreel <br /><span className="text-white/20">Autumn Series</span></h4>
                </div>
             </div>
          </div>
        </section>

        {/* Global CTA */}
        <section className="py-16 md:py-24 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
               <h2 className="text-4xl md:text-6xl font-serif font-bold mb-10 leading-tight">Begin Your <br /><span className="gold-gradient italic italic font-display">Visual Story</span></h2>
               <p className="text-white/30 text-xl font-light italic mb-12">Capture the essence of your next milestone with the AR lens of luxury.</p>
               <button 
                  onClick={() => window.open('https://wa.me/919731735298?text=Hello%2C%20I%20want%20to%20commission%20photography%20for%20my%20event.', '_blank')}
                  className="btn-gold !px-16"
               >
                 Book Photographer
               </button>
            </motion.div>
        </section>
      </div>
    </div>
  );
}
