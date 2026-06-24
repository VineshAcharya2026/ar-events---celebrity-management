import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Tag, Share2, Eye, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const posts = [
  {
    id: 1,
    title: 'Trends Defining The New Era of Luxury Events',
    excerpt: 'From immersive visual storytelling to sustainable luxury, discover the trends shaping the high-end wedding industry this year through our lens.',
    date: '12 May 2024',
    author: 'A.R. Founder',
    tag: 'Legacy',
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    title: 'Strategic Talent Alignment For Global Brands',
    excerpt: 'Why celebrity presence is more than just a face - how to strategically align global icons with your brand values for absolute market resonance.',
    date: '05 May 2024',
    author: 'Celebrity Desk',
    tag: 'Synergy',
    img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: 'The Architecture of The Destination Retreat',
    excerpt: 'Moving beyond the boardroom - how exclusive international locations are becoming the new standard for high-stakes corporate strategizing.',
    date: '28 Apr 2024',
    author: 'Corporate Lead',
    tag: 'Corporate',
    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800'
  }
];

import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { redirectToWhatsApp } from '@/src/lib/whatsapp';
import { useState } from 'react';

export default function Blog() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');

  const handleSubscribe = async () => {
    if (!email) return;
    setIsSubmitting(true);
    setSubscribeError('');
    try {
      await addDoc(collection(db, 'subscribers'), {
        email,
        createdAt: serverTimestamp(),
      });

      redirectToWhatsApp({
        name: 'Subscriber',
        email,
        phone: 'N/A',
        source: 'Newsletter Masterlist'
      });

      setEmail('');
      alert('Subscription Successful');
    } catch (err) {
      console.error(err);
      setSubscribeError('Unable to subscribe. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell bg-mesh relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-gold/5 blur-[150px] -z-10 rounded-full translate-x-1/4 -translate-y-1/4"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <span className="text-primary-gold uppercase tracking-[0.8em] text-[10px] font-bold mb-10 block font-display">Our Blog & Articles</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 italic italic leading-none">The Luxury <br /><span className="gold-gradient font-display italic italic">Blog</span></h1>
            <p className="text-white/30 text-xl font-light italic max-w-2xl mx-auto leading-relaxed">
              Sharing exclusive stories and trends across luxury event planning and celebrity management.
            </p>
          </motion.div>
        </div>

        {/* Featured Post - Cinematic Impact */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24 relative aspect-[21/9] rounded-[2rem] overflow-hidden group cursor-pointer p-4 bg-zinc-900/20 border border-white/5 backdrop-blur-3xl"
        >
           <div className="w-full h-full overflow-hidden rounded-[2.5rem] relative">
              <img 
                src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1600" 
                className="w-full h-full object-cover grayscale opacity-30 group-hover:scale-105 transition-all duration-[20s] group-hover:grayscale-0 group-hover:opacity-60" 
                alt="Featured post" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-16">
                 <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-[1px] bg-primary-gold"></div>
                    <span className="text-primary-gold font-bold text-[10px] uppercase tracking-[0.5em] italic font-display">Featured Event</span>
                 </div>
                 <h2 className="text-4xl md:text-7xl font-serif font-bold mb-10 max-w-4xl italic italic leading-tight">Redefining The Gala: Inside The World Of High-Stakes Award Shows</h2>
                 <p className="text-white/40 text-xl mb-12 max-w-2xl font-light italic">Go behind the scenes of India's most prestigious event planning and celebrity management.</p>
                 <div className="flex flex-wrap gap-12 items-center">
                    <div className="flex gap-8 items-center text-[10px] text-white/20 uppercase tracking-[0.4em] font-bold">
                       <span className="flex items-center gap-3"><Calendar size={16} className="text-primary-gold" /> 10 May 2024</span>
                       <span className="flex items-center gap-3"><User size={16} className="text-primary-gold" /> Editorial Board</span>
                    </div>
                    <button className="flex items-center gap-4 text-primary-gold font-bold text-xs uppercase tracking-widest group-hover:gap-6 transition-all duration-500">
                       Read Full Article <ArrowRight size={18} />
                    </button>
                 </div>
              </div>
           </div>
        </motion.div>

        {/* Blog Grid - Sophisticated Editorial */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-48">
          {posts.map((post, idx) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="luxury-card overflow-hidden group flex flex-col p-4 bg-zinc-900/20 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] hover:border-primary-gold/20 transition-all duration-1000"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-[1.8rem] relative">
                <img 
                   src={post.img} 
                   alt={post.title} 
                   className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 transition-all duration-[1.5s] group-hover:scale-110 group-hover:opacity-100"
                   referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                   <div className="bg-black/60 backdrop-blur-3xl px-6 py-2 rounded-xl text-primary-gold text-[9px] uppercase tracking-[0.4em] font-bold border border-white/5">
                      {post.tag}
                   </div>
                </div>
              </div>
              <div className="p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-[9px] text-white/20 uppercase tracking-[0.5em] font-bold italic font-sans">{post.date}</span>
                  <div className="flex gap-4">
                     <Share2 size={14} className="text-white/20 hover:text-primary-gold transition-colors cursor-pointer" />
                     <Eye size={14} className="text-white/20 hover:text-primary-gold transition-colors cursor-pointer" />
                  </div>
                </div>
                <h3 className="text-3xl font-serif font-bold mb-6 italic leading-tight group-hover:gold-gradient transition-all duration-700">{post.title}</h3>
                <p className="text-white/30 text-lg leading-relaxed mb-10 font-light italic flex-grow">{post.excerpt}</p>
                <Link to="/blog" className="text-primary-gold font-bold text-[10px] uppercase tracking-[0.5em] flex items-center gap-4 group-hover:gap-6 transition-all duration-500">
                   Explore Insights <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Masterlist Subscription - Elite Glassmorphism */}
        <section className="py-16 md:py-24 px-6 text-center relative rounded-[2rem] overflow-hidden border border-white/5 bg-zinc-900/20 backdrop-blur-3xl group">
           <div className="absolute -top-[100%] -left-[100%] w-[300%] h-[300%] bg-primary-gold/[0.02] -z-10 rotate-12 transition-all duration-[3s] group-hover:rotate-0"></div>
           
           <div className="max-w-4xl mx-auto relative z-10">
              <Sparkles className="text-primary-gold mx-auto mb-10 animate-pulse" size={48} />
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 italic italic">Subscribe To Our <br /><span className="gold-gradient font-display italic italic uppercase">Newsletter</span></h2>
              <p className="text-white/30 text-lg font-light italic mb-10 max-w-2xl mx-auto leading-relaxed">
                Receive exclusive updates on artist availabilities, event trends, and showcase highlights directly to your inbox.
              </p>
              
              <div className="flex flex-col md:flex-row max-w-2xl mx-auto gap-8 justify-center">
                 <div className="flex-grow relative">
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email Address" 
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-10 py-5 text-xl font-serif text-white outline-none focus:border-primary-gold transition-all placeholder:text-white/10 backdrop-blur-3xl" 
                    />
                 </div>
                 <button 
                  onClick={handleSubscribe}
                  disabled={isSubmitting}
                  className="btn-gold !rounded-2xl !px-16 !py-5 uppercase tracking-widest font-bold"
                 >
                   {isSubmitting ? '...' : 'Initialize'}
                 </button>
              </div>
              {subscribeError && <p className="text-red-400 text-sm mt-4">{subscribeError}</p>}
              <div className="flex items-center justify-center gap-6 mt-8 opacity-20">
                 <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                 <p className="text-[10px] text-white uppercase tracking-[0.5em] font-bold italic">Your privacy is fully guaranteed</p>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
