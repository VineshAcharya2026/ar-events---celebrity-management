import React, { useState, useEffect } from 'react';
import { 
  DollarSign, FileText, Calendar, User, ArrowUpRight,
  TrendingUp, Percent, ShieldCheck, CheckSquare, Search, Plus, Trash, X
} from 'lucide-react';
import { db, collection, getDocs, updateDoc, doc, addDoc, deleteDoc, serverTimestamp } from '@/src/services/firebase';
import { Invoice, InvoiceStatus } from './types';

interface FinancialsTabProps {
  currentRole: string;
  userEmail: string;
}

export default function FinancialsTab({ currentRole, userEmail }: FinancialsTabProps) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  // Milestone payment recording state
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentNotes, setPaymentNotes] = useState('');

  const isReadOnly = currentRole === 'Read-Only User';

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    setIsLoading(true);
    try {
      const snap = await getDocs(collection(db, 'invoices'));
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as Invoice));
      setInvoices(list);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly || !selectedInvoice || paymentAmount <= 0) return;

    try {
      const updatedPaid = (selectedInvoice.amountPaid || 0) + paymentAmount;
      const updatedPending = Math.max(0, (selectedInvoice.totalAmount || 0) - updatedPaid);
      const updatedStatus: InvoiceStatus = updatedPending === 0 ? 'Paid' : 'Partially Paid';

      const docRef = doc(db, 'invoices', selectedInvoice.id);
      await updateDoc(docRef, {
        amountPaid: updatedPaid,
        amountPending: updatedPending,
        status: updatedStatus,
        lastPaymentNotes: paymentNotes,
        updatedAt: new Date().toISOString()
      });

      // Log to system audit trail
      await addDoc(collection(db, 'activity_logs'), {
        user: 'AR System',
        userEmail: userEmail,
        action: 'Record Payment Milestone',
        details: `Recorded incoming payment of INR ${paymentAmount.toLocaleString()} for client ${selectedInvoice.clientName}`,
        timestamp: serverTimestamp()
      });

      // Synchronize related Communications log (Email receipt)
      await addDoc(collection(db, 'communications'), {
        type: 'Email',
        recipient: selectedInvoice.clientName,
        direction: 'Outbound',
        subject: `AR Events Payment Receipt Confirmation`,
        content: `Dear ${selectedInvoice.clientName}, This confirms receipt of INR ${paymentAmount.toLocaleString()} towards your elite contract. Outstanding Balance remaining is INR ${updatedPending.toLocaleString()}.`,
        status: 'Sent',
        timestamp: new Date().toISOString()
      });

      setIsRecordPaymentOpen(false);
      setPaymentAmount(0);
      setPaymentNotes('');
      fetchInvoices();
      setSelectedInvoice({
        ...selectedInvoice,
        amountPaid: updatedPaid,
        amountPending: updatedPending,
        status: updatedStatus
      });
      alert('Incoming payment and audit records logged successfully!');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteLedgerItem = async (id: string) => {
    if (isReadOnly) return;
    if (!window.confirm('Delete this transactional billing entry from ledger database?')) return;

    try {
      await deleteDoc(doc(db, 'invoices', id));
      fetchInvoices();
      setSelectedInvoice(null);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredInvoices = invoices.filter(i => {
    const matchesSearch = i.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) || i.type?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || i.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // KPI aggregates
  const rawSumRevenue = invoices.reduce((acc, current) => acc + (current.totalAmount || 0), 0);
  const rawSumCollected = invoices.reduce((acc, current) => acc + (current.amountPaid || 0), 0);
  const rawSumPending = invoices.reduce((acc, current) => acc + (current.amountPending || 0), 0);

  return (
    <div className="space-y-12 animate-fadeIn">
      {/* KPI stats blocks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="luxury-card p-10 border-white/5 rounded-3xl relative overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-950 to-[#D4AF37]/5">
            <TrendingUp className="text-[#D4AF37] absolute top-8 right-8 opacity-25" size={24} />
            <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold mb-2">Total Outstanding Revenue Contracted</p>
            <h3 className="text-3xl font-serif font-bold text-white leading-none">INR {rawSumRevenue.toLocaleString()}</h3>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mt-4 block">100% Verified Milestones</span>
         </div>

         <div className="luxury-card p-10 border-white/5 rounded-3xl relative overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-950 to-emerald-500/5">
            <CheckSquare className="text-emerald-500 absolute top-8 right-8 opacity-25" size={24} />
            <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold mb-2">Total Capital Received & Approved</p>
            <h3 className="text-3xl font-serif font-bold text-white leading-none">INR {rawSumCollected.toLocaleString()}</h3>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mt-4 block">Clear clearance approvals</span>
         </div>

         <div className="luxury-card p-10 border-white/5 rounded-3xl relative overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-950 to-red-500/5">
            <ArrowUpRight className="text-red-400 absolute top-8 right-8 opacity-25" size={24} />
            <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold mb-2">Outstanding Pending Reserves Due</p>
            <h3 className="text-3xl font-serif font-bold text-white leading-none">INR {rawSumPending.toLocaleString()}</h3>
            <span className="text-[10px] text-red-400 font-bold uppercase tracking-widest mt-4 block">Awaiting Callback triggers</span>
         </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-6">
        <div>
           <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold mb-2">Financial Accounting core</p>
           <h2 className="text-3xl font-serif font-bold italic">Billing <span className="gold-gradient">Ledger</span> ({filteredInvoices.length})</h2>
        </div>
      </div>

      {/* Searching toolbar */}
      <div className="luxury-card p-6 border-white/5 bg-zinc-900/20 backdrop-blur-3xl rounded-2xl flex flex-col md:flex-row gap-6">
         <div className="relative flex-grow">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
           <input 
              type="text" 
              placeholder="Search statements by client name, document invoice ID, item description..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl py-3.5 pl-12 pr-6 text-xs outline-none focus:border-primary-gold/40 transition-all w-full placeholder:text-white/20" 
           />
         </div>
         <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Clearance:</span>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-[10px] uppercase tracking-wider font-bold outline-none text-white focus:border-primary-gold/40 w-full"
            >
               <option value="All" className="bg-zinc-950">ALL PAYMENTS</option>
               <option value="Paid" className="bg-zinc-950">FULLY RESOLVED</option>
               <option value="Partially Paid" className="bg-zinc-950">PARTIALLY SETTLED</option>
               <option value="Unpaid" className="bg-zinc-950">UNPAID / OUTSTANDING</option>
            </select>
         </div>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-white/30 font-serif italic">Accessing billing records...</div>
      ) : filteredInvoices.length === 0 ? (
        <div className="py-20 text-center text-white/20 font-serif italic border border-dashed border-white/5 rounded-3xl">No corresponding transactional records discovere.</div>
      ) : (
         <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
            
            {/* Table ledger */}
            <div className="xl:col-span-2 luxury-card p-8 border-white/5 rounded-3xl overflow-hidden">
               <div className="overflow-x-auto">
                  <table className="w-full text-left font-sans">
                     <thead className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-bold border-b border-white/5">
                        <tr>
                           <th className="pb-6">VIP Client Account</th>
                           <th className="pb-6">Document Type</th>
                           <th className="pb-6">Approved Cap</th>
                           <th className="pb-6">Payments Done</th>
                           <th className="pb-6">Balanced Reserve</th>
                           <th className="pb-6">Gate</th>
                        </tr>
                     </thead>
                     <tbody className="text-xs">
                        {filteredInvoices.map((inv) => (
                           <tr 
                             key={inv.id}
                             onClick={() => setSelectedInvoice(inv)}
                             className={`border-b border-white/5 cursor-pointer hover:bg-white/[0.01] transition-all ${selectedInvoice?.id === inv.id ? 'bg-white/[0.02]' : ''}`}
                           >
                              <td className="py-6 font-bold text-white text-sm">
                                 {inv.clientName}
                              </td>
                              <td className="py-6 text-white/60 font-medium">
                                 {inv.type}
                              </td>
                              <td className="py-6 font-semibold text-[#D4AF37]">
                                 INR {inv.totalAmount?.toLocaleString()}
                              </td>
                              <td className="py-6 text-emerald-400 font-medium">
                                 INR {inv.amountPaid?.toLocaleString() || 0}
                              </td>
                              <td className="py-6 text-red-400 font-semibold">
                                 INR {inv.amountPending?.toLocaleString() || 0}
                              </td>
                              <td className="py-6">
                                 <span className={`px-2 py-0.5 rounded text-[8px] tracking-wide font-bold uppercase ${
                                    inv.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' :
                                    inv.status === 'Partially Paid' ? 'bg-blue-500/10 text-blue-400' :
                                    'bg-red-500/10 text-red-500'
                                 }`}>
                                    {inv.status}
                                 </span>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>

            {/* Financial auditing panel */}
            <div className="luxury-card p-10 border-white/5 rounded-3xl min-h-[500px]">
               {selectedInvoice ? (
                 <div className="space-y-8">
                    <div>
                       <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-3 py-1 rounded-md">Ledger Entry Audit</span>
                       <h3 className="text-2xl font-serif font-bold italic mt-4">{selectedInvoice.clientName}</h3>
                       <p className="text-xs text-white/40 uppercase tracking-widest mt-1 font-bold">{selectedInvoice.type}</p>
                    </div>

                    <div className="space-y-4 border-t border-b border-white/5 py-6 font-mono text-xs">
                       <div className="flex justify-between">
                          <span className="text-white/30">Contract Cap:</span>
                          <span className="text-[#D4AF37] font-semibold">INR {selectedInvoice.totalAmount?.toLocaleString()}</span>
                       </div>
                       <div className="flex justify-between text-emerald-400">
                          <span className="text-white/30">Cleared Advance:</span>
                          <span>INR {selectedInvoice.amountPaid?.toLocaleString()}</span>
                       </div>
                       <div className="flex justify-between text-red-400">
                          <span className="text-white/30">Outstanding Due:</span>
                          <span>INR {selectedInvoice.amountPending?.toLocaleString()}</span>
                       </div>
                       <div className="flex justify-between">
                          <span className="text-white/30">Due Date Plan:</span>
                          <span className="text-white font-serif">{selectedInvoice.dueDate || 'TBD'}</span>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Document Item Breakdown</span>
                       <div className="space-y-2">
                          {selectedInvoice.items?.map((item: any, id: number) => (
                             <div key={id} className="flex justify-between items-center text-xs bg-white/[0.01] p-3 border border-white/5 rounded-xl">
                                <span className="text-white/60 truncate max-w-[150px]">{item.description}</span>
                                <span className="text-[#D4AF37] font-bold">INR {item.amount?.toLocaleString()}</span>
                             </div>
                          ))}
                       </div>
                    </div>

                    {!isReadOnly && selectedInvoice.status !== 'Paid' && (
                       <button 
                         onClick={() => setIsRecordPaymentOpen(true)}
                         className="w-full btn-gold !py-4 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                       >
                          Record Milestone Payment
                       </button>
                    )}

                    {!isReadOnly && (
                       <button 
                         onClick={() => handleDeleteLedgerItem(selectedInvoice.id)}
                         className="w-full text-center text-red-500/60 hover:text-red-400 text-[10px] tracking-widest uppercase font-bold"
                       >
                          Scrub Record Ledger Item
                       </button>
                    )}
                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-center text-white/10 py-20">
                    <DollarSign size={40} className="mb-4 text-[#D4AF37]/35 animate-pulse" />
                    <p className="font-serif italic text-sm">Select any transactional invoice card to view items balance breakdowns and record milestones.</p>
                 </div>
               )}
            </div>

         </div>
      )}

      {/* RECORD ADVANCE PAYMENT POPUP */}
      {isRecordPaymentOpen && selectedInvoice && (
         <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fadeIn">
            <div className="luxury-card max-w-lg w-full p-10 border-white/10 bg-zinc-950 rounded-[2.5rem]">
               <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-serif font-bold italic text-white">Record Milestone Payment</h3>
                  <button onClick={() => setIsRecordPaymentOpen(false)} className="text-white/40 hover:text-white"><X size={18} /></button>
               </div>

               <form onSubmit={handleRecordPayment} className="space-y-6">
                  <div className="space-y-1 block">
                     <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Target Client Account</span>
                     <p className="text-sm font-semibold">{selectedInvoice.clientName}</p>
                     <p className="text-xs text-[#D4AF37] font-mono">Unpaid Due Balance: INR {selectedInvoice.amountPending?.toLocaleString()}</p>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Milestone Amount Ingress (INR)</label>
                     <input 
                       type="number"
                       required
                       min={1}
                       max={selectedInvoice.amountPending}
                       value={paymentAmount || ''}
                       onChange={(e) => setPaymentAmount(Number(e.target.value))}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-5 py-4 text-sm text-[#D4AF37] outline-none focus:border-[#D4AF37]/40 font-mono"
                       placeholder="INR amount received"
                     />
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Method & Internal Clearance Reference Notes</label>
                     <textarea 
                       rows={3}
                       value={paymentNotes}
                       onChange={(e) => setPaymentNotes(e.target.value)}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-5 py-4 text-xs text-white outline-none focus:border-[#D4AF37]/40 font-serif"
                       placeholder="e.g. Cleared via HDFC Bank NEFT Transaction ID 811..."
                     />
                  </div>

                  <button 
                     type="submit"
                     className="w-full btn-gold !py-4.5 rounded-2xl font-bold uppercase tracking-widest text-xs"
                  >
                     Approve clearance Ingress
                  </button>
               </form>
            </div>
         </div>
      )}
    </div>
  );
}
