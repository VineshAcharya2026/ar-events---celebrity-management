import React, { useState, useEffect } from 'react';
import { 
  Plus, Search, Filter, Trash, Edit2, Check, X, 
  Send, Phone, FileText, Calendar, DollarSign, Users,
  Heart, ShieldAlert, Sparkles, Sliders, ChevronRight, Download
} from 'lucide-react';
import { db, collection, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, setDoc } from '@/src/services/firebase';
import { handleFirestoreError, OperationType } from '@/src/lib/firestoreUtils';
import { Lead, LeadStatus, LeadPriority, LeadSource, EventType } from './types';
import { jsPDF } from 'jspdf';
import { CONTACT } from '@/src/lib/contact';

interface LeadsTabProps {
  currentRole: string;
  userEmail: string;
}

export default function LeadsTab({ currentRole, userEmail }: LeadsTabProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  
  // Modals & Panels
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  // Form States
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [source, setSource] = useState<LeadSource>('Website');
  const [eventType, setEventType] = useState<EventType>('Wedding');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [guestCount, setGuestCount] = useState(100);
  const [budget, setBudget] = useState('₹1,50,000');
  const [priority, setPriority] = useState<LeadPriority>('Warm');
  const [status, setStatus] = useState<LeadStatus>('New');
  const [assignedExecutive, setAssignedExecutive] = useState('');
  const [notes, setNotes] = useState('');

  // WhatsApp simulation state
  const [whatsAppTemplate, setWhatsAppTemplate] = useState('Greeting');
  const [customText, setCustomText] = useState('');

  // Invoice generator state
  const [invoiceType, setInvoiceType] = useState<'Proforma Invoice' | 'Tax Invoice' | 'Payment Receipt'>('Proforma Invoice');
  const [dueDate, setDueDate] = useState('');
  const [invoiceItems, setInvoiceItems] = useState<{ desc: string; amount: number }[]>([
    { desc: 'Creative Concept & Elegant Theme Styling', amount: 50000 },
    { desc: 'Premium Truss Canopy & Multi-tier Staging Layout', amount: 120000 }
  ]);
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemAmount, setNewItemAmount] = useState(0);

  // Read-only user check
  const isReadOnly = currentRole === 'Read-Only User';

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const snap = await getDocs(collection(db, 'leads'));
      const list: Lead[] = snap.docs.map(d => ({
        id: d.id,
        ...d.data()
      } as Lead));
      // Sort by date or ID
      list.sort((a, b) => {
        const timeA = a.createdAt?.seconds || 0;
        const timeB = b.createdAt?.seconds || 0;
        return timeB - timeA;
      });
      setLeads(list);
    } catch (err) {
      console.error(err);
      handleFirestoreError(err, OperationType.LIST, 'leads');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setCompanyName('');
    setPhone('');
    setWhatsapp('');
    setEmail('');
    setAddress('');
    setSource('Website');
    setEventType('Wedding');
    setEventDate('');
    setLocation('');
    setGuestCount(100);
    setBudget('₹2,00,000');
    setPriority('Warm');
    setStatus('New');
    setAssignedExecutive('');
    setNotes('');
    setNewItemDesc('');
    setNewItemAmount(0);
  };

  const handleOpenCreate = () => {
    if (isReadOnly) return;
    resetForm();
    setIsEditing(false);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (lead: Lead) => {
    if (isReadOnly) return;
    setIsEditing(true);
    setSelectedLead(lead);
    
    setName(lead.name || '');
    setCompanyName(lead.companyName || '');
    setPhone(lead.phone || '');
    setWhatsapp(lead.whatsapp || '');
    setEmail(lead.email || '');
    setAddress(lead.address || '');
    setSource(lead.source || 'Website');
    setEventType(lead.eventType || 'Wedding');
    setEventDate(lead.eventDate || '');
    setLocation(lead.location || '');
    setGuestCount(lead.guestCount || 100);
    setBudget(lead.budget || '₹1,50,000');
    setPriority(lead.priority || 'Warm');
    setStatus(lead.status || 'New');
    setAssignedExecutive(lead.assignedExecutive || '');
    setNotes(lead.notes || '');

    setIsFormOpen(true);
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly) return;

    const payload = {
      name,
      companyName,
      phone,
      whatsapp: whatsapp || phone,
      email,
      address,
      source,
      eventType,
      eventDate,
      location,
      guestCount: Number(guestCount),
      budget,
      priority,
      status,
      assignedExecutive,
      notes,
      updatedAt: serverTimestamp()
    };

    try {
      if (isEditing && selectedLead) {
        await updateDoc(doc(db, 'leads', selectedLead.id), payload);
        
        // Audit log
        await addDoc(collection(db, 'activity_logs'), {
          user: 'AR System',
          userEmail: userEmail,
          action: 'Modify Lead',
          details: `Updated details for customer ${name}`,
          timestamp: serverTimestamp()
        });

        // Sync with related Client if event converted
        if (status === 'Converted') {
          // Check if client exists, if not create one
          await setDoc(doc(db, 'clients', `c-${selectedLead.id}`), {
            id: `c-${selectedLead.id}`,
            name,
            companyName,
            phone,
            email,
            address,
            totalRevenue: parseFloat(budget.replace(/[^0-9.]/g, '')) || 0,
            eventIds: [`e-${selectedLead.id}`],
            createdAt: new Date().toISOString()
          }, { merge: true });

          // Also set up default event
          await setDoc(doc(db, 'events', `e-${selectedLead.id}`), {
            id: `e-${selectedLead.id}`,
            name: `${name}'s Private ${eventType}`,
            clientName: name,
            clientId: `c-${selectedLead.id}`,
            eventType,
            eventDate,
            venue: location,
            budget,
            eventManager: assignedExecutive || 'Devika Nair',
            status: 'Planning',
            checklist: [
              { id: 'c1', task: 'Review original proposal terms and expectations', done: true },
              { id: 'c2', task: 'Schedule initial decorator venue walk-through', done: false }
            ],
            timeline: [
              { id: 't1', time: '18:00', activity: 'Gala entrance launch' }
            ],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }, { merge: true });
        }
      } else {
        const docRef = await addDoc(collection(db, 'leads'), {
          ...payload,
          createdAt: serverTimestamp()
        });

        await addDoc(collection(db, 'activity_logs'), {
          user: 'AR System',
          userEmail: userEmail,
          action: 'Create Lead',
          details: `Created new client inquiry for ${name}`,
          timestamp: serverTimestamp()
        });
      }
      setIsFormOpen(false);
      resetForm();
      fetchLeads();
    } catch (err) {
      console.error(err);
      handleFirestoreError(err, OperationType.WRITE, 'leads');
    }
  };

  const handleDeleteLead = async (id: string, name: string) => {
    if (isReadOnly) return;
    if (!window.confirm(`Are you absolutely sure you want to scrub registry record for: ${name}?`)) return;

    try {
      await deleteDoc(doc(db, 'leads', id));
      await addDoc(collection(db, 'activity_logs'), {
        user: 'AR System',
        userEmail: userEmail,
        action: 'Delete Lead',
        details: `Deleted lead record for ${name}`,
        timestamp: serverTimestamp()
      });
      fetchLeads();
      if (selectedLead && selectedLead.id === id) {
        setSelectedLead(null);
      }
    } catch (err) {
      console.error(err);
      handleFirestoreError(err, OperationType.DELETE, 'leads');
    }
  };

  // WhatsApp simulation call
  const handleSendWhatsApp = async () => {
    if (!selectedLead) return;
    let text = '';
    
    if (whatsAppTemplate === 'Greeting') {
      text = `Greetings ${selectedLead.name}!\n\nThis is Devika from AR Events & Celebrity Management team.\nWe have reviewed your request for a ${selectedLead.eventType} on ${selectedLead.eventDate || 'your preferred date'}.\n\nOur luxury consultants are crafting a unique concept matching your budget of ${selectedLead.budget}.\n\nCan we set up a quick 5-min briefing call today?`;
    } else if (whatsAppTemplate === 'Quotation') {
      text = `Dear ${selectedLead.name},\n\nWe have generated formal Quotation ARQ-2026-${selectedLead.id.substring(0,4).toUpperCase()} for your prestigious ${selectedLead.eventType} on ${selectedLead.eventDate || 'TBD'}.\n\nPlease let us know if the curated theme items meet your requirements.\n\nWarm regards,\nAR Corporate Desk`;
    } else {
      text = customText;
    }

    try {
      // Create outbound communication log
      await addDoc(collection(db, 'communications'), {
        type: 'WhatsApp',
        recipient: selectedLead.whatsapp || selectedLead.phone,
        direction: 'Outbound',
        templateName: whatsAppTemplate === 'Custom' ? 'Custom Text' : whatsAppTemplate,
        content: text,
        status: 'Sent',
        timestamp: new Date().toISOString()
      });

      // Show alert & close
      alert(`Message safely transmitted to SIMULATED WhatsApp line (${CONTACT.phoneDisplay}) targeted to Recipient: ${selectedLead.whatsapp || selectedLead.phone}!\n\nCheck Communications history tab.`);
      setIsWhatsAppOpen(false);
      setCustomText('');
    } catch (err) {
      console.error(err);
    }
  };

  // PDF Quote Generation
  const handleGenerateInvoicePdf = async () => {
    if (!selectedLead) return;

    try {
      const doc = new jsPDF();
      
      // Royal Header theme styling
      doc.setFillColor(5, 5, 5);
      doc.rect(0, 0, 220, 45, 'F');
      
      // Branding text
      doc.setTextColor(212, 175, 55); // gold
      doc.setFont('serif', 'bold');
      doc.setFontSize(26);
      doc.text("AR EVENTS & CELEBRITY MANAGEMENT", 15, 20);
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(10);
      doc.text("PRINCIPAL LUXURY PORTFOLIO & AUDIT LEDGER", 15, 30);
      doc.text(`Enquiries: ${CONTACT.email} | Mobile: ${CONTACT.phoneDisplay}`, 15, 36);

      // Metas
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(14);
      doc.text(`${invoiceType.toUpperCase()}`, 15, 60);
      doc.setFontSize(10);
      doc.text(`Reference No: AR-${invoiceType.substring(0,3).toUpperCase()}-2026-${selectedLead.id.substring(0,5).toUpperCase()}`, 15, 68);
      doc.text(`Issue Date: ${new Date().toLocaleDateString()}`, 15, 74);
      doc.text(`Due Date: ${dueDate || 'TBD'}`, 15, 80);

      // Client Box
      doc.rect(130, 53, 65, 30);
      doc.setFont('sans', 'bold');
      doc.text("BILL TO:", 135, 60);
      doc.setFont('sans', 'normal');
      doc.text(`${selectedLead.name}`, 135, 66);
      if (selectedLead.companyName) doc.text(`${selectedLead.companyName}`, 135, 72);
      doc.text(`${selectedLead.phone}`, 135, 78);

      // Table Header
      doc.setFillColor(212, 175, 55);
      doc.rect(15, 95, 180, 8, 'F');
      doc.setTextColor(0, 0, 0);
      doc.text("SR.", 18, 100);
      doc.text("TASK DESCRIPTION / MILESTONE RESOURCE", 35, 100);
      doc.text("CAPITAL ALLOCATION", 155, 100);

      let currentY = 112;
      let totalSum = 0;
      doc.setTextColor(80, 80, 80);

      invoiceItems.forEach((item, idx) => {
        doc.text(`${idx + 1}`, 18, currentY);
        doc.text(`${item.desc}`, 35, currentY);
        doc.text(`INR ${item.amount.toLocaleString()}`, 155, currentY);
        totalSum += item.amount;
        currentY += 10;
        doc.line(15, currentY - 5, 195, currentY - 5);
      });

      // Total Capital
      doc.setFont('sans', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text("AGGREGATE CONTRACT CAP:", 100, currentY + 10);
      doc.setTextColor(212, 175, 55);
      doc.text(`INR ${totalSum.toLocaleString()}`, 160, currentY + 10);

      // Terms
      doc.setFont('sans', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text("TERMS AND PROTOCOLS:", 15, currentY + 25);
      doc.text("1. All initial artist booking security fees require a 50% non-refundable advance authorization.", 15, currentY + 31);
      doc.text("2. Tax invoices will carry 18% GST as per Government compliance guidelines.", 15, currentY + 37);
      doc.text("3. This serves as an electronic certification and does not require manual hardware signatures.", 15, currentY + 43);

      doc.save(`AR-Accounting-${selectedLead.name.replace(/\s+/g, '-')}.pdf`);

      // Add to accounting ledger collection
      await addDoc(collection(db, 'invoices'), {
        leadId: selectedLead.id,
        clientId: `c-${selectedLead.id}`,
        clientName: selectedLead.name,
        type: invoiceType,
        date: new Date().toLocaleDateString(),
        dueDate: dueDate || 'TBD',
        totalAmount: totalSum,
        amountPaid: invoiceType === 'Payment Receipt' ? totalSum : 0,
        amountPending: invoiceType === 'Payment Receipt' ? 0 : totalSum,
        items: invoiceItems.map((item, key) => ({ id: `i-${key}`, description: item.desc, amount: item.amount })),
        status: invoiceType === 'Payment Receipt' ? 'Paid' : 'Unpaid',
        createdAt: new Date().toISOString()
      });

      // Create communication log
      await addDoc(collection(db, 'communications'), {
        type: 'Email',
        recipient: selectedLead.email,
        direction: 'Outbound',
        subject: `AR Events - ${invoiceType} Proposal Issued`,
        content: `Dear ${selectedLead.name}, please find attached the digital ${invoiceType} representing budget breakdown.`,
        status: 'Sent',
        timestamp: new Date().toISOString()
      });

      alert(`Official ${invoiceType} dynamic PDF downloaded successfully, recorded in accounting database, and synced to client logs!`);
      setIsQuoteOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddItem = () => {
    if (!newItemDesc) return;
    setInvoiceItems([...invoiceItems, { desc: newItemDesc, amount: newItemAmount }]);
    setNewItemDesc('');
    setNewItemAmount(0);
  };

  const handleRemoveItem = (index: number) => {
    setInvoiceItems(invoiceItems.filter((_, i) => i !== index));
  };

  // Searching filter logic
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.eventType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.assignedExecutive?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || lead.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="space-y-12 animate-fadeIn relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold mb-2">Registry & Customer Core</p>
           <h2 className="text-3xl font-serif font-bold italic">Lead <span className="gold-gradient">Management</span> ({filteredLeads.length})</h2>
        </div>
        <button 
          onClick={handleOpenCreate}
          disabled={isReadOnly}
          className="btn-gold !px-8 !py-4 rounded-xl flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold font-sans disabled:opacity-30"
        >
          <Plus size={16} /> Initiate New Mandate
        </button>
      </div>

      {/* Searching & Filters toolbar */}
      <div className="luxury-card p-6 border-white/5 bg-zinc-900/20 backdrop-blur-3xl rounded-2xl flex flex-col md:flex-row gap-6 items-center">
        <div className="relative flex-grow w-full">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" size={16} />
           <input 
              type="text" 
              placeholder="Search by Client, Company, Event, or Executive..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl py-3.5 pl-12 pr-6 text-xs outline-none focus:border-primary-gold/40 transition-all w-full placeholder:text-white/20" 
           />
        </div>
        
        <div className="flex flex-wrap md:flex-nowrap gap-4 w-full md:w-auto">
          <div className="flex items-center gap-3 w-full md:w-auto">
             <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Status:</span>
             <select 
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
               className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-[10px] uppercase tracking-wider font-bold outline-none text-white focus:border-primary-gold/40"
             >
                <option value="All" className="bg-zinc-950">ALL</option>
                <option value="New" className="bg-zinc-950">NEW</option>
                <option value="Contacted" className="bg-zinc-950">CONTACTED</option>
                <option value="Proposal Sent" className="bg-zinc-950">PROPOSAL SENT</option>
                <option value="Negotiation" className="bg-zinc-950">NEGOTIATION</option>
                <option value="Follow-Up" className="bg-zinc-950">FOLLOW-UP</option>
                <option value="Converted" className="bg-zinc-950">CONVERTED</option>
                <option value="Lost" className="bg-zinc-950">LOST</option>
             </select>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
             <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Priority:</span>
             <select 
               value={priorityFilter}
               onChange={(e) => setPriorityFilter(e.target.value)}
               className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-[10px] uppercase tracking-wider font-bold outline-none text-white focus:border-primary-gold/40"
             >
                <option value="All" className="bg-zinc-950">ALL</option>
                <option value="Hot" className="bg-zinc-950">HOT</option>
                <option value="Warm" className="bg-zinc-950">WARM</option>
                <option value="Cold" className="bg-zinc-950">COLD</option>
             </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-white/40 font-serif italic">Loading database records...</div>
      ) : filteredLeads.length === 0 ? (
        <div className="py-20 text-center text-white/30 font-serif italic border border-dashed border-white/5 rounded-3xl">No corresponding mandate records located in the registry.</div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          
          {/* Main Leads Ledger Table */}
          <div className="xl:col-span-2 luxury-card p-8 border-white/5 rounded-3xl overflow-hidden">
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-bold border-b border-white/5">
                     <tr>
                        <th className="pb-6">Identity / Source</th>
                        <th className="pb-6">Service Theme</th>
                        <th className="pb-6">Capital Scope</th>
                        <th className="pb-6">Priority</th>
                        <th className="pb-6">Status Gate</th>
                     </tr>
                  </thead>
                  <tbody className="text-xs">
                     {filteredLeads.map((lead) => (
                        <tr 
                          key={lead.id} 
                          onClick={() => setSelectedLead(lead)}
                          className={`border-b border-white/5 cursor-pointer hover:bg-white/[0.02] transition-colors ${selectedLead?.id === lead.id ? 'bg-white/[0.03]' : ''}`}
                        >
                           <td className="py-5">
                              <div className="font-bold text-white text-sm mb-1">{lead.name}</div>
                              <div className="flex items-center gap-2">
                                 <span className="text-[8px] uppercase tracking-widest text-[#D4AF37] font-semibold">{lead.source}</span>
                                 <span className="text-white/20">•</span>
                                 <span className="text-[9px] text-white/40 font-serif lowercase italic">{lead.email}</span>
                              </div>
                           </td>
                           <td className="py-5 flex flex-col justify-center">
                              <div className="font-serif italic text-base text-white/80">{lead.eventType}</div>
                              <div className="text-[9px] text-white/30 font-bold tracking-widest">{lead.location || 'TBD'}</div>
                           </td>
                           <td className="py-5 font-bold text-[#D4AF37] text-base font-sans leading-none">{lead.budget}</td>
                           <td className="py-5">
                              <span className={`px-2.5 py-1 text-[8px] font-bold rounded-md border ${
                                lead.priority === 'Hot' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                lead.priority === 'Warm' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                'bg-blue-500/10 text-blue-400 border-blue-500/20'
                              }`}>
                                {lead.priority}
                              </span>
                           </td>
                           <td className="py-5">
                              <span className={`px-3 py-1.5 rounded-full text-[8px] font-bold uppercase tracking-wider flex items-center gap-1.5 w-fit ${
                                lead.status === 'New' ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20' :
                                lead.status === 'Converted' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' :
                                lead.status === 'Lost' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                 <span className={`w-1 h-1 rounded-full ${
                                    lead.status === 'New' ? 'bg-teal-400' :
                                    lead.status === 'Converted' ? 'bg-emerald-400' :
                                    lead.status === 'Lost' ? 'bg-red-500' : 'bg-amber-400'
                                 }`}></span>
                                 {lead.status}
                              </span>
                           </td>
                        </tr>
                     ))}
                  </tbody>
                </table>
             </div>
          </div>

          {/* CRM Profile Sidebar - Selected Lead Details */}
          <div className="luxury-card p-10 border-white/5 rounded-3xl flex flex-col justify-between min-h-[500px]">
             {selectedLead ? (
               <div className="space-y-8 flex-grow">
                 <div>
                   <div className="flex justify-between items-start mb-4">
                     <span className="text-[8px] tracking-[0.25em] font-bold uppercase text-[#D4AF37] bg-[#D4AF37]/5 px-3 py-1 border border-[#D4AF37]/10 rounded-md">
                       Client File
                     </span>
                     <div className="flex gap-2">
                       <button 
                         onClick={() => handleOpenEdit(selectedLead)}
                         disabled={isReadOnly}
                         className="p-2 border border-white/5 hover:border-[#D4AF37]/30 rounded-xl hover:text-[#D4AF37] text-white/30 transition-all disabled:opacity-25"
                       >
                         <Edit2 size={14} />
                       </button>
                       <button 
                         onClick={() => handleDeleteLead(selectedLead.id, selectedLead.name)}
                         disabled={isReadOnly}
                         className="p-2 border border-white/5 hover:border-red-500/40 rounded-xl hover:text-red-500 text-white/30 transition-all disabled:opacity-25"
                       >
                         <Trash size={14} />
                       </button>
                     </div>
                   </div>
                   <h3 className="text-2xl font-serif font-bold italic leading-tight">{selectedLead.name}</h3>
                   <p className="text-xs text-white/40 font-bold uppercase tracking-wider">{selectedLead.companyName || 'Private Host'}</p>
                 </div>

                 <div className="space-y-4 border-t border-b border-white/5 py-6">
                   <div className="flex justify-between text-xs">
                     <span className="text-white/30">Phone:</span>
                     <span className="text-white font-mono">{selectedLead.phone}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                     <span className="text-white/30">WhatsApp Recipient:</span>
                     <span className="text-white font-mono">{selectedLead.whatsapp || selectedLead.phone}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                     <span className="text-white/30">Email Address:</span>
                     <span className="text-white">{selectedLead.email}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                     <span className="text-white/30">Service Request:</span>
                     <span className="text-[#D4AF37] font-serif italic text-base leading-none">{selectedLead.eventType}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                     <span className="text-white/30">Event Location:</span>
                     <span className="text-white text-right max-w-[150px] truncate">{selectedLead.location || 'Not Specified'}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                     <span className="text-white/30">Tentative Date:</span>
                     <span className="text-white font-serif">{selectedLead.eventDate || 'Pending Discussion'}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                     <span className="text-white/30">Guest Capacity:</span>
                     <span className="text-white">{selectedLead.guestCount || 'TBD'} pax</span>
                   </div>
                   <div className="flex justify-between text-xs">
                     <span className="text-white/30">Budget Valuation:</span>
                     <span className="text-[#D4AF37] font-bold text-sm bg-[#D4AF37]/5 px-2 py-0.5 rounded-md">{selectedLead.budget}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                     <span className="text-white/30">Sales Representative:</span>
                     <span className="text-white font-medium">{selectedLead.assignedExecutive || 'Unassigned'}</span>
                   </div>
                 </div>

                 <div className="space-y-3">
                   <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block">Internal Briefing Notes:</span>
                   <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl text-xs text-white/60 leading-relaxed font-serif italic max-h-[120px] overflow-y-auto">
                     {selectedLead.notes || 'No notes currently recorded.'}
                   </div>
                 </div>

                 {/* Administrative Quick Actions */}
                 <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
                    <button 
                      onClick={() => {
                        setInvoiceItems([
                          { desc: `Creative Theme Styling & Decor layout for Private ${selectedLead.eventType}`, amount: 75000 },
                          { desc: `Artist Booking Setup Fee Block Advance`, amount: 150000 },
                          { desc: `Frictionless Rigging Truss & Professional Sound/Trusses Setup`, amount: 100000 }
                        ]);
                        setDueDate('');
                        setInvoiceType('Proforma Invoice');
                        setIsQuoteOpen(true);
                      }}
                      className="flex items-center justify-center gap-2 bg-gradient-to-r from-zinc-900 to-zinc-800 border border-white/5 hover:border-[#D4AF37]/30 text-[9px] uppercase tracking-widest font-bold py-3.5 rounded-xl text-white/60 hover:text-[#D4AF37] transition-all"
                    >
                      <FileText size={12} /> Generate Quote
                    </button>
                    <button 
                      onClick={() => setIsWhatsAppOpen(true)}
                      className="flex items-center justify-center gap-2 bg-gradient-to-r from-zinc-900 to-zinc-800 border border-white/5 hover:border-emerald-500/30 text-[9px] uppercase tracking-widest font-bold py-3.5 rounded-xl text-white/60 hover:text-emerald-400 transition-all"
                    >
                      <Send size={12} /> WhatsApp ping
                    </button>
                 </div>
               </div>
             ) : (
               <div className="flex-grow flex flex-col items-center justify-center text-center text-white/15 h-full">
                  <Sliders size={48} className="mb-6 opacity-30 animate-pulse text-[#D4AF37]" />
                  <p className="font-serif italic text-base">Select a client mandate file from the registry to initialize full-scale tracking and operations.</p>
               </div>
             )}
          </div>

        </div>
      )}

      {/* LEAD CREATION / MOUNTING SLIDEOUT PANEL */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex justify-end animate-fadeIn">
          <div className="w-full max-w-2xl bg-zinc-950 border-l border-white/10 p-12 md:p-16 overflow-y-auto h-full flex flex-col justify-between">
            <div>
               <div className="flex justify-between items-center mb-12">
                  <h3 className="text-3xl font-serif font-bold italic">
                    {isEditing ? 'Modify Mandate' : 'Initiate New Mandate'}
                  </h3>
                  <button 
                    onClick={() => setIsFormOpen(false)}
                    className="p-3 border border-white/5 hover:border-red-500/20 text-white/40 hover:text-white rounded-xl transition-all"
                  >
                     <X size={18} />
                  </button>
               </div>

               <form onSubmit={handleSubmitLead} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Principal Name</label>
                        <input 
                          type="text" 
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5"
                          placeholder="Lord/Lady, Director, Partner..."
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Enterprise Affinity</label>
                        <input 
                          type="text" 
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5"
                          placeholder="LVMH India, Reliance Corp..."
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Primary Hotline</label>
                        <input 
                          type="text" 
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5"
                          placeholder="+91 99999 99999"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Secure WhatsApp Target</label>
                        <input 
                          type="text" 
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5"
                          placeholder="+91 99999 99999"
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Secure Electronic Mail</label>
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5"
                          placeholder="client@excellence.vip"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Source of Inquiry</label>
                        <select 
                          value={source}
                          onChange={(e) => setSource(e.target.value as LeadSource)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all text-white font-sans"
                        >
                           <option value="Website" className="bg-zinc-950">Website Inquiry</option>
                           <option value="WhatsApp" className="bg-zinc-950">WhatsApp Channel</option>
                           <option value="Instagram" className="bg-zinc-950">Instagram Portal</option>
                           <option value="Facebook" className="bg-zinc-950">Facebook Ad</option>
                           <option value="Referral" className="bg-zinc-950">Elite Referral</option>
                           <option value="Google" className="bg-zinc-950">Google Organic</option>
                           <option value="Walk-In" className="bg-zinc-950">Manual Walk-In</option>
                           <option value="Other" className="bg-zinc-950">Other Network</option>
                        </select>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold ml-1">EventType Designation</label>
                        <select 
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value as EventType)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all text-white font-sans"
                        >
                           <option value="Wedding" className="bg-zinc-950">Weddings Management</option>
                           <option value="Corporate Event" className="bg-zinc-950">Corporate Ceremony</option>
                           <option value="Celebrity Event" className="bg-zinc-950">A-List Star Engagement</option>
                           <option value="Private Party" className="bg-zinc-950">Elite Personal Party</option>
                           <option value="Concert" className="bg-zinc-950">Concerts Production</option>
                           <option value="Product Launch" className="bg-zinc-950">Product Launch Activation</option>
                           <option value="DJ Night" className="bg-zinc-950">DJ Arena Night</option>
                           <option value="Other" className="bg-zinc-950">Other Premium Venue Event</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Event Target Date</label>
                        <input 
                          type="date" 
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all"
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Venue Target</label>
                        <input 
                          type="text" 
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5"
                          placeholder="Taj Jodhpur, Grand Hyatt..."
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">pax Capacity</label>
                        <input 
                          type="number" 
                          value={guestCount}
                          onChange={(e) => setGuestCount(Number(e.target.value))}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Allocated Capital Allocation</label>
                        <input 
                          type="text" 
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5"
                          placeholder="e.g. ₹50,00,000"
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Lead Priority</label>
                        <select 
                          value={priority}
                          onChange={(e) => setPriority(e.target.value as LeadPriority)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all"
                        >
                           <option value="Hot" className="bg-zinc-950">HOT (Immediate)</option>
                           <option value="Warm" className="bg-zinc-950">WARM (Consultancy)</option>
                           <option value="Cold" className="bg-zinc-950">COLD (Long term)</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">System Status</label>
                        <select 
                          value={status}
                          onChange={(e) => setStatus(e.target.value as LeadStatus)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all"
                        >
                           <option value="New" className="bg-zinc-950">NEW INQUIRY</option>
                           <option value="Contacted" className="bg-zinc-950">CONTACT INITIATED</option>
                           <option value="Proposal Sent" className="bg-zinc-950">PROPOSAL REGISTERED</option>
                           <option value="Negotiation" className="bg-zinc-950">IN NEGOTIATIONS</option>
                           <option value="Follow-Up" className="bg-zinc-950">ACTIVE FOLLOW-UP</option>
                           <option value="Converted" className="bg-zinc-950">CONVERTED (ACTIVE EVENT)</option>
                           <option value="Lost" className="bg-zinc-950">CLOSED / ARCHIVED</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Assigned Liaison</label>
                        <input 
                          type="text" 
                          value={assignedExecutive}
                          onChange={(e) => setAssignedExecutive(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5"
                          placeholder="Devika, Vikram..."
                        />
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Detailed Briefing & Requirements Notes</label>
                     <textarea 
                       rows={4}
                       value={notes}
                       onChange={(e) => setNotes(e.target.value)}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4.5 px-6 text-sm text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5 font-serif"
                       placeholder="Specify VIP requirements, design requests, booking conditions..."
                     />
                  </div>

                  <button 
                    type="submit"
                    className="w-full btn-gold !py-5 mt-8 font-[9px] uppercase tracking-[0.2em] font-bold text-center"
                  >
                     {isEditing ? 'Save Mandate Revision' : 'Secure Inbound Lead'}
                  </button>
               </form>
            </div>
          </div>
        </div>
      )}

      {/* WHATSAPP PROPOSAL SIMULATION POPUP */}
      {isWhatsAppOpen && selectedLead && (
         <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fadeIn">
            <div className="luxury-card max-w-xl w-full p-10 border-white/10 bg-zinc-950 rounded-[2.5rem]">
               <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                     <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
                     <h4 className="text-xl font-serif font-bold italic text-white flex items-center gap-2">
                        Secure <span className="text-emerald-400 font-sans font-bold">WhatsApp</span> Pipeline
                     </h4>
                  </div>
                  <button onClick={() => setIsWhatsAppOpen(false)} className="text-white/45 hover:text-white"><X size={18} /></button>
               </div>

               <div className="space-y-6">
                  <div className="space-y-1 block">
                     <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Selected Recipient</span>
                     <p className="text-sm font-semibold">{selectedLead.name} ({selectedLead.phone})</p>
                     <p className="text-[9px] text-[#D4AF37] tracking-widest uppercase font-bold italic">Virtual Integration Line: {CONTACT.phoneDisplay}</p>
                  </div>

                  <div className="space-y-2">
                     <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Pre-approved Templates</span>
                     <div className="grid grid-cols-3 gap-3">
                        {['Greeting', 'Quotation', 'Custom'].map((temp) => (
                           <button 
                             key={temp}
                             onClick={() => setWhatsAppTemplate(temp)}
                             className={`py-3 px-4 rounded-xl border text-[9px] uppercase tracking-wider font-bold transition-all ${
                                whatsAppTemplate === temp 
                                   ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                   : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] text-white/40'
                             }`}
                           >
                              {temp}
                           </button>
                        ))}
                     </div>
                  </div>

                  {whatsAppTemplate === 'Greeting' && (
                     <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl text-xs text-white/50 leading-relaxed font-serif italic max-h-[140px] overflow-y-auto">
                        "Greetings <strong className="text-white">{selectedLead.name}</strong>! This is Devika from AR Events & Celebrity Management... Can we set up a quick 5-min briefing call?"
                     </div>
                  )}

                  {whatsAppTemplate === 'Quotation' && (
                     <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl text-xs text-white/50 leading-relaxed font-serif italic max-h-[140px] overflow-y-auto">
                        "Dear <strong className="text-white">{selectedLead.name}</strong>, We have generated formal Quotation ARQ-2026 for your prestigious <strong className="text-white">{selectedLead.eventType}</strong>... Warm regards, Event Desk."
                     </div>
                  )}

                  {whatsAppTemplate === 'Custom' && (
                     <textarea 
                       rows={4}
                       placeholder="Draft unique custom transmission..."
                       value={customText}
                       onChange={(e) => setCustomText(e.target.value)}
                       className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4 px-6 text-xs text-white outline-none focus:border-emerald-500/40 transition-all font-serif"
                     />
                  )}

                  <button 
                    onClick={handleSendWhatsApp}
                    className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-black py-4.5 rounded-2xl text-[10px] uppercase tracking-[0.2em] font-bold text-center flex items-center justify-center gap-3 shadow-[0_15px_40px_rgba(16,185,129,0.15)]"
                  >
                     <Send size={14} /> Transmit Instant Protocol
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* QUOTATION GENERATOR BUILDER popup */}
      {isQuoteOpen && selectedLead && (
         <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6 overflow-y-auto animate-fadeIn">
            <div className="luxury-card max-w-2xl w-full p-10 border-white/10 bg-zinc-950 rounded-[2.5rem] my-10">
               <div className="flex justify-between items-center mb-8">
                  <div>
                     <span className="text-[8px] uppercase tracking-widest text-[#D4AF37] font-bold">Accounting ledger core</span>
                     <h4 className="text-2xl font-serif font-bold italic text-white leading-none">Assemble <span className="gold-gradient">Financial Document</span></h4>
                  </div>
                  <button onClick={() => setIsQuoteOpen(false)} className="text-white/45 hover:text-white"><X size={18} /></button>
               </div>

               <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Document Type</label>
                        <select 
                          value={invoiceType}
                          onChange={(e) => setInvoiceType(e.target.value as any)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-xs outline-none text-white focus:border-primary-gold/40"
                        >
                           <option value="Proforma Invoice" className="bg-zinc-950">PROFORMA INVOICE proposal</option>
                           <option value="Tax Invoice" className="bg-zinc-950">OFFICIAL TAX INVOICE</option>
                           <option value="Payment Receipt" className="bg-zinc-950">PAYMENT RECEIPT confirmation</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Due Date</label>
                        <input 
                          type="date"
                          value={dueDate}
                          onChange={(e) => setDueDate(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none text-white focus:border-primary-gold/40"
                        />
                     </div>
                  </div>

                  {/* Pricing Items lists */}
                  <div className="space-y-4">
                     <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Line Items</span>
                     <div className="space-y-3">
                        {invoiceItems.map((item, idx) => (
                           <div key={idx} className="flex justify-between items-center bg-white/[0.02] p-4 border border-white/5 rounded-xl">
                              <div className="text-xs">
                                 <p className="font-bold text-white">{item.desc}</p>
                                 <p className="text-[9px] text-[#D4AF37] font-semibold">INR {item.amount.toLocaleString()}</p>
                              </div>
                              <button 
                                onClick={() => handleRemoveItem(idx)}
                                className="p-1 px-2.5 text-red-500/60 hover:text-red-400 hover:bg-red-500/10 rounded-lg text-[9px] font-bold"
                              >
                                 Scrub
                              </button>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* Add pricing item */}
                  <div className="p-5 border border-white/5 bg-white/[0.01] rounded-2xl space-y-4">
                     <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Add Custom Item Line</span>
                     <div className="grid grid-cols-3 gap-4">
                        <input 
                          type="text"
                          placeholder="Line item description..."
                          value={newItemDesc}
                          onChange={(e) => setNewItemDesc(e.target.value)}
                          className="col-span-2 bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none text-white focus:border-primary-gold/40 placeholder:text-white/10"
                        />
                        <input 
                          type="number"
                          placeholder="Amount in INR..."
                          value={newItemAmount || ''}
                          onChange={(e) => setNewItemAmount(Number(e.target.value))}
                          className="bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none text-white focus:border-primary-gold/40"
                        />
                     </div>
                     <button 
                       type="button"
                       onClick={handleAddItem}
                       className="px-4 py-2 bg-white/5 border border-white/5 hover:border-[#D4AF37]/20 hover:text-[#D4AF37] rounded-xl text-[9px] uppercase tracking-widest font-bold font-sans text-white/40 transition-all flex items-center gap-2"
                     >
                        <Plus size={12} /> Add Item Row
                     </button>
                  </div>

                  <button 
                    onClick={handleGenerateInvoicePdf}
                    className="w-full btn-gold !py-5 mt-6 font-[9px] uppercase tracking-[0.2em] font-bold text-center flex items-center justify-center gap-3 rounded-2xl"
                  >
                     <Download size={14} /> Download PDF & Register in Ledger
                  </button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
