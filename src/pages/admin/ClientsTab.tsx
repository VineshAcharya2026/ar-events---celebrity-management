import React, { useState, useEffect } from 'react';
import { 
  Users, Mail, Phone, MapPin, Building, DollarSign,
  Briefcase, MessageSquare, FileText, ChevronRight, Search, 
  Trash, Plus, Eye, CheckCircle2, ShieldCheck, X
} from 'lucide-react';
import { db, collection, getDocs, doc, setDoc, deleteDoc, addDoc, serverTimestamp } from '@/src/services/firebase';
import { Client, CommunicationLog, Invoice } from './types';

interface ClientsTabProps {
  currentRole: string;
  userEmail: string;
}

export default function ClientsTab({ currentRole, userEmail }: ClientsTabProps) {
  const [clients, setClients] = useState<Client[]>([]);
  const [comms, setComms] = useState<CommunicationLog[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  // New Client creation state
  const [isNewClientOpen, setIsNewClientOpen] = useState(false);
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [revenue, setRevenue] = useState(0);

  const isReadOnly = currentRole === 'Read-Only User';

  useEffect(() => {
    fetchClientsAndLogs();
  }, []);

  const fetchClientsAndLogs = async () => {
    setIsLoading(true);
    try {
      const clientSnap = await getDocs(collection(db, 'clients'));
      const clientList = clientSnap.docs.map(d => ({ id: d.id, ...d.data() } as Client));
      setClients(clientList);

      const commSnap = await getDocs(collection(db, 'communications'));
      const commList = commSnap.docs.map(d => ({ id: d.id, ...d.data() } as CommunicationLog));
      // Sort comms desc
      commList.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setComms(commList);

      const invSnap = await getDocs(collection(db, 'invoices'));
      const invList = invSnap.docs.map(d => ({ id: d.id, ...d.data() } as Invoice));
      setInvoices(invList);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly) return;

    try {
      const newId = `c-${Date.now()}`;
      const payload = {
        id: newId,
        name,
        companyName,
        phone,
        email,
        address,
        totalRevenue: Number(revenue),
        eventIds: [],
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, 'clients', newId), payload);
      
      // Log activities
      await addDoc(collection(db, 'activity_logs'), {
        user: 'AR System',
        userEmail: userEmail,
        action: 'Create Client',
        details: `Created new client profile index for ${name}`,
        timestamp: serverTimestamp()
      });

      setIsNewClientOpen(false);
      setName('');
      setCompanyName('');
      setPhone('');
      setEmail('');
      setAddress('');
      setRevenue(0);
      fetchClientsAndLogs();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteClient = async (id: string, name: string) => {
    if (isReadOnly) return;
    if (!window.confirm(`Scrub profile record for: ${name}?`)) return;

    try {
      await deleteDoc(doc(db, 'clients', id));
      fetchClientsAndLogs();
      if (selectedClient?.id === id) setSelectedClient(null);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredClients = clients.filter(c => 
    c.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold mb-2 font-mono">Consolidated Accounts</p>
           <h2 className="text-3xl font-serif font-bold italic">Client <span className="gold-gradient">Profiles</span> ({filteredClients.length})</h2>
        </div>
        <button 
          onClick={() => { if (!isReadOnly) setIsNewClientOpen(true); }}
          disabled={isReadOnly}
          className="btn-gold !px-8 !py-4 rounded-xl flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold disabled:opacity-30"
        >
          <Plus size={16} /> New Client Profile
        </button>
      </div>

      {/* Searched Boxs */}
      <div className="luxury-card p-6 border-white/5 bg-zinc-900/20 backdrop-blur-3xl rounded-2xl">
         <div className="relative w-full">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
           <input 
              type="text" 
              placeholder="Search custom profiles by Name, corporate partner, or electronic email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl py-3.5 pl-12 pr-6 text-xs outline-none focus:border-primary-gold/40 transition-all w-full placeholder:text-white/20" 
           />
         </div>
      </div>

      {isLoading ? (
         <div className="py-20 text-center text-white/30 font-serif italic">Compiling luxury client portfolios...</div>
      ) : filteredClients.length === 0 ? (
         <div className="py-20 text-center text-white/20 font-serif italic border border-dashed border-white/5 rounded-3xl">No corresponding client accounts discovered.</div>
      ) : (
         <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
            
            {/* Clients Directory lists */}
            <div className="xl:col-span-2 luxury-card p-8 border-white/5 rounded-3xl">
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-bold border-b border-white/5">
                        <tr>
                           <th className="pb-6">VIP Client Contact Card</th>
                           <th className="pb-6">Company Group</th>
                           <th className="pb-6">Affiliated Revenue</th>
                           <th className="pb-6 text-right">Records Action</th>
                        </tr>
                     </thead>
                     <tbody className="text-xs">
                        {filteredClients.map((client) => (
                           <tr 
                             key={client.id}
                             onClick={() => setSelectedClient(client)}
                             className={`border-b border-white/5 cursor-pointer hover:bg-white/[0.01] transition-colors ${selectedClient?.id === client.id ? 'bg-white/[0.02]' : ''}`}
                           >
                              <td className="py-6">
                                 <div className="font-bold text-white text-sm mb-1">{client.name}</div>
                                 <div className="text-[10px] text-white/40 tracking-wider font-mono lowercase">{client.email}</div>
                              </td>
                              <td className="py-6 text-white/60 font-medium">
                                 {client.companyName || 'Private Elite'}
                              </td>
                              <td className="py-6 text-[#D4AF37] font-bold font-sans text-base leading-none">
                                 INR {client.totalRevenue?.toLocaleString()}
                              </td>
                              <td className="py-6 text-right">
                                 <div className="flex justify-end gap-3" onClick={(e) => e.stopPropagation()}>
                                    <button 
                                      onClick={() => setSelectedClient(client)}
                                      className="p-2 border border-white/5 rounded-xl hover:text-white/80 hover:border-white/20 text-white/30 transition-all"
                                    >
                                       <Eye size={12} />
                                    </button>
                                    <button 
                                      onClick={() => handleDeleteClient(client.id, client.name)}
                                      disabled={isReadOnly}
                                      className="p-2 border border-white/5 rounded-xl hover:text-red-500 hover:border-red-500/20 text-white/30 transition-all disabled:opacity-20"
                                    >
                                       <Trash size={12} />
                                    </button>
                                 </div>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>

            {/* Profile Drawer detailing Events communication and invoices */}
            <div className="luxury-card p-10 border-white/5 rounded-3xl min-h-[500px]">
               {selectedClient ? (
                 <div className="space-y-8">
                    <div>
                       <span className="text-[8px] uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-3 py-1 rounded-md">Validated Portfolio</span>
                       <h3 className="text-2xl font-serif font-bold italic mt-4">{selectedClient.name}</h3>
                       <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{selectedClient.companyName || 'Private Individual'}</p>
                    </div>

                    <div className="space-y-4 border-t border-b border-white/5 py-6">
                       <div className="flex items-center gap-4 text-xs">
                          <Phone size={14} className="text-[#D4AF37]" />
                          <span className="text-white fill-none text-right font-mono">{selectedClient.phone}</span>
                       </div>
                       <div className="flex items-center gap-4 text-xs">
                          <Mail size={14} className="text-[#D4AF37]" />
                          <span className="text-white truncate lg:max-w-[200px]">{selectedClient.email}</span>
                       </div>
                       <div className="flex items-center gap-4 text-xs">
                          <MapPin size={14} className="text-[#D4AF37]" />
                          <span className="text-white text-right font-serif leading-tight">{selectedClient.address || 'Address Not Provided'}</span>
                       </div>
                       <div className="flex items-center gap-4 text-xs pt-2">
                          <DollarSign size={14} className="text-[#D4AF37]" />
                          <span className="text-[#D4AF37] font-bold text-sm">Revenue Generated: INR {selectedClient.totalRevenue?.toLocaleString()}</span>
                       </div>
                    </div>

                    {/* Financial document log summaries */}
                    <div className="space-y-4">
                       <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Ledger Records</span>
                       <div className="space-y-2">
                          {invoices.filter(i => i.clientId === selectedClient.id || i.clientId === `c-${selectedClient.id}`).length === 0 ? (
                             <p className="text-[10px] italic text-white/20">No invoice milestones recorded yet.</p>
                          ) : (
                             invoices.filter(i => i.clientId === selectedClient.id || i.clientId === `c-${selectedClient.id}`).map(inv => (
                                <div key={inv.id} className="flex justify-between items-center bg-white/[0.01] p-3 border border-white/5 rounded-xl">
                                   <div>
                                      <p className="text-xs font-bold text-white">{inv.type}</p>
                                      <p className="text-[8px] uppercase tracking-widest font-mono text-white/35">Due: {inv.dueDate}</p>
                                   </div>
                                   <div className="text-right">
                                      <p className="text-xs font-serif font-bold text-[#D4AF37]">INR {inv.totalAmount?.toLocaleString()}</p>
                                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                                         inv.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                                      }`}>
                                         {inv.status}
                                      </span>
                                   </div>
                                </div>
                             ))
                          )}
                       </div>
                    </div>

                    {/* Historical communications logs */}
                    <div className="space-y-4">
                       <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Communications Log Portfolio</span>
                       <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2">
                          {comms.filter(c => c.recipient === selectedClient.phone) .length === 0 ? (
                             <p className="text-[10px] italic text-white/20 font-serif">No messages recorded in communication log.</p>
                          ) : (
                             comms.filter(c => c.recipient === selectedClient.phone).map((log) => (
                                <div key={log.id} className="p-4 bg-white/[0.01] rounded-xl border border-white/5 space-y-2">
                                   <div className="flex justify-between text-[9px] font-bold uppercase tracking-wider">
                                      <span className={log.type === 'WhatsApp' ? 'text-emerald-400' : 'text-blue-400'}>
                                         {log.type}
                                      </span>
                                      <span className="text-white/25">{new Date(log.timestamp).toLocaleDateString()}</span>
                                   </div>
                                   <p className="text-[11px] text-white/50 italic font-serif leading-relaxed">
                                      "{log.content}"
                                   </p>
                                   <div className="text-[8px] uppercase font-semibold text-emerald-400 flex items-center gap-1">
                                      <CheckCircle2 size={10} /> Transmission Success
                                   </div>
                                </div>
                             ))
                          )}
                       </div>
                    </div>

                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-center text-white/10 py-20">
                    <Users size={40} className="mb-4 text-[#D4AF37]/40 animate-pulse" />
                    <p className="font-serif italic text-sm">Select a master client file to launch customer CRM ledger auditing.</p>
                 </div>
               )}
            </div>

         </div>
      )}

      {/* NEW CLIENT DIALOGUE */}
      {isNewClientOpen && (
         <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fadeIn">
            <div className="luxury-card max-w-xl w-full p-10 border-white/10 bg-zinc-950 rounded-[2.5rem]">
               <div className="flex justify-between items-center mb-10">
                  <h3 className="text-2xl font-serif font-bold italic">Register VIP Client Account</h3>
                  <button onClick={() => setIsNewClientOpen(false)} className="text-white/40 hover:text-white"><X size={18} /></button>
               </div>

               <form onSubmit={handleCreateClient} className="space-y-6">
                  <div className="space-y-1">
                     <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Legal Name</label>
                     <input 
                       type="text" required value={name} onChange={(e) => setName(e.target.value)}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3.5 px-5 text-sm outline-none focus:border-primary-gold/40 text-white"
                       placeholder="e.g. Anand Mahindra"
                     />
                  </div>

                  <div className="space-y-1">
                     <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Enterprise</label>
                     <input 
                       type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3.5 px-5 text-sm outline-none focus:border-primary-gold/40 text-white"
                       placeholder="e.g. Mahindra Group"
                     />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Contact Line</label>
                        <input 
                          type="text" required value={phone} onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3.5 px-5 text-sm outline-none focus:border-primary-gold/40 text-white font-mono"
                          placeholder="+91 91234 56789"
                        />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Electronic Mail</label>
                        <input 
                          type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3.5 px-5 text-sm outline-none focus:border-primary-gold/40 text-white"
                          placeholder="anand@mahindra.co.in"
                        />
                     </div>
                  </div>

                  <div className="space-y-1">
                     <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Address Corporate Headquarters</label>
                     <input 
                       type="text" value={address} onChange={(e) => setAddress(e.target.value)}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3.5 px-5 text-sm outline-none focus:border-primary-gold/40 text-white"
                       placeholder="Gateway Building, Apollo Bunder, Mumbai"
                     />
                  </div>

                  <div className="space-y-1">
                     <label className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block">Starting Registered Revenue (INR)</label>
                     <input 
                       type="number" value={revenue || ''} onChange={(e) => setRevenue(Number(e.target.value))}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3.5 px-5 text-sm outline-none focus:border-primary-gold/40 text-[#D4AF37]"
                       placeholder="INR Valuation"
                     />
                  </div>

                  <button 
                    type="submit"
                    className="w-full btn-gold !py-4.5 font-bold uppercase tracking-widest text-xs"
                  >
                     Commit Client Record
                  </button>
               </form>
            </div>
         </div>
      )}
    </div>
  );
}
