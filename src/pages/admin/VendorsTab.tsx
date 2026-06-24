import React, { useState, useEffect } from 'react';
import { 
  Briefcase, Phone, Mail, Award, CheckCircle2, Search,
  Plus, Trash, X, ShieldAlert, Star, Users, MapPin, ExternalLink
} from 'lucide-react';
import { db, collection, getDocs, doc, setDoc, deleteDoc, addDoc, serverTimestamp } from '@/src/services/firebase';
import { Vendor, VendorCategory } from './types';

interface VendorsTabProps {
  currentRole: string;
  userEmail: string;
}

export default function VendorsTab({ currentRole, userEmail }: VendorsTabProps) {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);

  // Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<VendorCategory>('Decorator');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [rate, setRate] = useState('');
  const [pricingDetails, setPricingDetails] = useState('');
  const [rating, setRating] = useState(5);

  const isReadOnly = currentRole === 'Read-Only User';

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    setIsLoading(true);
    try {
      const snap = await getDocs(collection(db, 'vendors'));
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as Vendor));
      setVendors(list);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateVendor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly) return;

    try {
      const newId = `v-${Date.now()}`;
      const payload = {
        id: newId,
        name,
        category,
        phone,
        email,
        rate,
        pricingDetails,
        rating: Number(rating),
        performanceHistory: [],
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, 'vendors', newId), payload);

      await addDoc(collection(db, 'activity_logs'), {
        user: 'AR System',
        userEmail: userEmail,
        action: 'Add Vendor',
        details: `Enrolled new contractor member ${name} into core registry`,
        timestamp: serverTimestamp()
      });

      setIsFormOpen(false);
      setName('');
      setPhone('');
      setEmail('');
      setRate('');
      setPricingDetails('');
      setRating(5);
      fetchVendors();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteVendor = async (id: string, name: string) => {
    if (isReadOnly) return;
    if (!window.confirm(`Scrub catalog card for: ${name}?`)) return;

    try {
      await deleteDoc(doc(db, 'vendors', id));
      fetchVendors();
      if (selectedVendor?.id === id) setSelectedVendor(null);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredVendors = vendors.filter(v => {
    const matchesSearch = v.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.pricingDetails?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || v.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold mb-2">Contractors Directory</p>
           <h2 className="text-3xl font-serif font-bold italic">Vendor <span className="gold-gradient">Roster</span> ({filteredVendors.length})</h2>
        </div>
        <button 
          onClick={() => { if (!isReadOnly) setIsFormOpen(true); }}
          disabled={isReadOnly}
          className="btn-gold !px-8 !py-4 rounded-xl flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold disabled:opacity-30"
        >
          <Plus size={16} /> Enroll Vendor Contractor
        </button>
      </div>

      {/* Toolbar filters */}
      <div className="luxury-card p-6 border-white/5 bg-zinc-900/20 backdrop-blur-3xl rounded-2xl flex flex-col md:flex-row gap-6">
         <div className="relative flex-grow">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
           <input 
              type="text" 
              placeholder="Search partner specialists, rates, details, or catalog entries..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl py-3.5 pl-12 pr-6 text-xs outline-none focus:border-primary-gold/40 transition-all w-full placeholder:text-white/20" 
           />
         </div>
         <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Sector:</span>
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-[10px] uppercase tracking-wider font-bold outline-none text-white focus:border-primary-gold/40 w-full"
            >
               <option value="All" className="bg-zinc-950">ALL SECTORS</option>
               <option value="Decorator" className="bg-zinc-950">DECOR & ARCHITECTURE</option>
               <option value="Sound Vendor" className="bg-zinc-950">SOUND SYSTEMS</option>
               <option value="Light Vendor" className="bg-zinc-950">LASER & LIGHTINGS</option>
               <option value="Artist" className="bg-zinc-950">ARTISTS & MUSIC</option>
               <option value="Celebrity" className="bg-zinc-950">CELEBRITY ROSTER</option>
               <option value="Photographer" className="bg-zinc-950">PHOTOGRAPHY</option>
               <option value="Venue" className="bg-zinc-950">PALACE & VENUES</option>
               <option value="Security Agency" className="bg-zinc-950">SECURITY SERVICES</option>
            </select>
         </div>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-white/30 font-serif italic">Accessing premium networks directories...</div>
      ) : filteredVendors.length === 0 ? (
        <div className="py-20 text-center text-white/20 font-serif italic border border-dashed border-white/5 rounded-3xl">No corresponding contractors registered under this search scope.</div>
      ) : (
         <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
            
            {/* Vendor List catalog cards */}
            <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
               {filteredVendors.map((vendor) => (
                  <div 
                    key={vendor.id}
                    onClick={() => setSelectedVendor(vendor)}
                    className={`luxury-card p-8 border hover:border-primary-gold/40 transition-all cursor-pointer relative overflow-hidden group ${
                       selectedVendor?.id === vendor.id ? 'border-primary-gold/60 bg-zinc-900/30' : 'border-white/5 bg-zinc-900/10'
                    }`}
                  >
                     <div className="absolute top-0 right-0 w-16 h-16 bg-[#D4AF37]/5 -rotate-45 translate-x-8 -translate-y-8"></div>
                     <div className="flex justify-between items-start mb-6">
                        <span className="text-[8px] uppercase font-mono tracking-widest text-[#D4AF37] border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-2.5 py-1 rounded-md mb-2 block">
                           {vendor.category}
                        </span>
                        
                        <div className="flex gap-1 text-[#D4AF37]">
                           {[...Array(vendor.rating || 5)].map((_, i) => (
                              <Star key={i} size={10} className="fill-[#D4AF37]" />
                           ))}
                        </div>
                     </div>

                     <h4 className="text-xl font-serif font-bold italic mb-2 group-hover:text-[#D4AF37] transition-all">{vendor.name}</h4>
                     <p className="text-xs text-white/60 mb-6 font-semibold line-clamp-2">{vendor.pricingDetails || 'No spec briefing entered.'}</p>

                     <div className="flex justify-between items-center border-t border-white/5 pt-5 text-xs">
                        <span className="text-white/30">Contract Rate:</span>
                        <span className="text-[#D4AF37] font-bold font-mono">{vendor.rate || 'Request Quote'}</span>
                     </div>
                  </div>
               ))}
            </div>

            {/* Vendor Audit detail sheet */}
            <div className="luxury-card p-10 border-white/5 rounded-3xl min-h-[500px]">
               {selectedVendor ? (
                 <div className="space-y-8">
                    <div>
                       <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 px-3 py-1 rounded-md border border-[#D4AF37]/15">Catalog Record</span>
                       <h3 className="text-2xl font-serif font-bold italic mt-4">{selectedVendor.name}</h3>
                       <p className="text-xs font-semibold text-white/40 uppercase tracking-widest">{selectedVendor.category}</p>
                    </div>

                    <div className="space-y-4 border-t border-b border-white/5 py-6">
                       <div className="flex justify-between text-xs">
                          <span className="text-white/30">Target Hotline:</span>
                          <span className="text-white font-mono">{selectedVendor.phone}</span>
                       </div>
                       <div className="flex justify-between text-xs">
                          <span className="text-white/30">Electronic Office:</span>
                          <span className="text-white font-medium lowercase">{selectedVendor.email}</span>
                       </div>
                       <div className="flex justify-between text-xs">
                          <span className="text-white/30">Charter Rate:</span>
                          <span className="text-[#D4AF37] font-bold">{selectedVendor.rate}</span>
                       </div>
                    </div>

                    <div className="space-y-2">
                       <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Equipment & Capability Spec Sheets:</span>
                       <p className="text-xs text-white/60 leading-relaxed font-serif italic p-4 bg-white/[0.01] border border-white/5 rounded-xl">
                          {selectedVendor.pricingDetails || 'No specialty specifications listed currently.'}
                       </p>
                    </div>

                    {/* Historical checks */}
                    <div className="space-y-4">
                       <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Historic Gig Reviews</span>
                       <div className="space-y-3">
                          {!selectedVendor.performanceHistory || selectedVendor.performanceHistory.length === 0 ? (
                             <p className="text-[11px] italic text-white/25">No verified logs inside active directories.</p>
                          ) : (
                             selectedVendor.performanceHistory.map((val, idx) => (
                                <div key={idx} className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                                   <div className="flex justify-between text-[10px] font-bold uppercase">
                                      <span className="text-[#D4AF37] font-serif">{val.eventName}</span>
                                      <span className="text-white/20 font-mono">{val.date}</span>
                                   </div>
                                   <p className="text-xs text-white/50 italic font-serif">"{val.review}"</p>
                                   <div className="flex justify-end gap-1 text-[#D4AF37]">
                                      {[...Array(val.rating || 5)].map((_, ke) => (
                                         <Star key={ke} size={8} className="fill-[#D4AF37]" />
                                      ))}
                                   </div>
                                </div>
                             ))
                          )}
                       </div>
                    </div>

                    <button 
                      onClick={() => handleDeleteVendor(selectedVendor.id, selectedVendor.name)}
                      disabled={isReadOnly}
                      className="w-full py-4 bg-red-500/10 hover:bg-red-500/15 border border-red-500/15 rounded-xl text-[9px] uppercase tracking-widest font-bold text-red-400 transition-all disabled:opacity-20 flex items-center justify-center gap-2"
                    >
                       Scrub Contractor Profile
                    </button>
                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-center text-white/10 py-20">
                    <Star size={40} className="mb-4 text-[#D4AF37]/35 animate-pulse" />
                    <p className="font-serif italic text-sm">Select an elite contractor card to pull up contact nodes, rates schedules, and prior reviews.</p>
                 </div>
               )}
            </div>

         </div>
      )}

      {/* NEW CONTRACTOR ENTRY MODAL */}
      {isFormOpen && (
         <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fadeIn">
            <div className="luxury-card max-w-xl w-full p-10 border-white/10 bg-zinc-950 rounded-[2.5rem]">
               <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-serif font-bold italic">Enroll Contractor Specialist</h3>
                  <button onClick={() => setIsFormOpen(false)} className="text-white/40 hover:text-white"><X size={18} /></button>
               </div>

               <form onSubmit={handleCreateVendor} className="space-y-5">
                  <div className="space-y-1">
                     <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Spec Name</label>
                     <input 
                       type="text" required value={name} onChange={(e) => setName(e.target.value)}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 px-5 text-xs outline-none focus:border-primary-gold/40 text-white"
                       placeholder="e.g. DJ Khushi or Taj Lake Palace"
                     />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Roster Category</label>
                        <select 
                          value={category} onChange={(e) => setCategory(e.target.value as VendorCategory)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 px-4 text-xs outline-none text-white focus:border-primary-gold/40"
                        >
                           <option value="Decorator" className="bg-zinc-950">Decorations Specialist</option>
                           <option value="Sound Vendor" className="bg-zinc-950">Sound Systems Equipment</option>
                           <option value="Light Vendor" className="bg-zinc-950">Laser & Stage Lighting</option>
                           <option value="Artist" className="bg-zinc-950">Artists & Singer</option>
                           <option value="Celebrity" className="bg-zinc-950">Celebrities / Star</option>
                           <option value="Photographer" className="bg-zinc-950">Photography & Film</option>
                           <option value="Venue" className="bg-zinc-950">Plaza Royal Venues</option>
                           <option value="Security Agency" className="bg-zinc-950">Elite Security Squads</option>
                        </select>
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Specialty Rating</label>
                        <select 
                          value={rating} onChange={(e) => setRating(Number(e.target.value))}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 px-4 text-xs outline-none text-white focus:border-primary-gold/40"
                        >
                           <option value="5" className="bg-zinc-950">★★★★★ Gold Standard</option>
                           <option value="4" className="bg-zinc-950">★★★★ Preferred Partner</option>
                           <option value="3" className="bg-zinc-950">★★★ Vetted Partner</option>
                        </select>
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Call Hotline</label>
                        <input 
                          type="text" required value={phone} onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 px-5 text-xs outline-none focus:border-primary-gold/40 text-white font-mono"
                          placeholder="+91 99990 TASTY"
                        />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Internal Mail Address</label>
                        <input 
                          type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 px-5 text-xs outline-none focus:border-primary-gold/40 text-white"
                          placeholder="specialist@network.vip"
                        />
                     </div>
                  </div>

                  <div className="space-y-1">
                     <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">Consolidated Base Charter Rate (INR)</label>
                     <input 
                       type="text" required value={rate} onChange={(e) => setRate(e.target.value)}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 px-5 text-xs outline-none focus:border-primary-gold/40 text-[#D4AF37]"
                       placeholder="e.g. ₹5,00,000 / night"
                     />
                  </div>

                  <div className="space-y-1">
                     <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Contract Spec Briefing & Inventory Specs</label>
                     <textarea 
                       rows={3} required value={pricingDetails} onChange={(e) => setPricingDetails(e.target.value)}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 px-5 text-xs outline-none focus:border-primary-gold/40 text-white font-serif"
                       placeholder="List specialized sound boards, specific light counts, security teams numbers or hotel suite numbers..."
                     />
                  </div>

                  <button 
                    type="submit"
                    className="w-full btn-gold !py-4 mt-4 font-bold uppercase tracking-widest text-xs"
                  >
                     Register Specialists
                  </button>
               </form>
            </div>
         </div>
      )}
    </div>
  );
}
