import React, { useState, useEffect } from 'react';
import { 
  BarChart2, TrendingUp, Calendar, ArrowUpRight, Award, 
  Download, Sliders, CheckSquare, MessageSquare, PieChart, Info
} from 'lucide-react';
import { db, collection, getDocs } from '@/src/services/firebase';
import { Lead, Client, EventRecord, Vendor, Invoice } from './types';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart as RePieChart, Pie, Cell, Legend
} from 'recharts';

interface ReportsTabProps {
  currentRole: string;
}

export default function ReportsTab({ currentRole }: ReportsTabProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Date Filters
  const [dateRange, setDateRange] = useState<string>('All Time');

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      const leadSnap = await getDocs(collection(db, 'leads'));
      setLeads(leadSnap.docs.map(d => ({ id: d.id, ...d.data() } as Lead)));

      const clientSnap = await getDocs(collection(db, 'clients'));
      setClients(clientSnap.docs.map(d => ({ id: d.id, ...d.data() } as Client)));

      const eventSnap = await getDocs(collection(db, 'events'));
      setEvents(eventSnap.docs.map(d => ({ id: d.id, ...d.data() } as EventRecord)));

      const vendorSnap = await getDocs(collection(db, 'vendors'));
      setVendors(vendorSnap.docs.map(d => ({ id: d.id, ...d.data() } as Vendor)));

      const invoiceSnap = await getDocs(collection(db, 'invoices'));
      setInvoices(invoiceSnap.docs.map(d => ({ id: d.id, ...d.data() } as Invoice)));
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Convert to beautiful clean CSV
  const convertToCSV = (data: any[], fileName: string) => {
    if (data.length === 0) {
      alert('Registry reports category carries no active records to compile.');
      return;
    }

    // Capture clean flat properties for elite summaries
    const headers = Object.keys(data[0]).filter(header => typeof data[0][header] !== 'object');
    
    const rows = data.map(row => 
      headers.map(header => {
        const val = row[header];
        const formatted = (val === null || val === undefined) ? '' : String(val);
        // Escaping double quotes inside csv boundaries
        return `"${formatted.replace(/"/g, '""')}"`;
      }).join(',')
    );

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${fileName}-${new Date().toISOString().substring(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Trigger Excel format downloads
  const handleExportCategory = (type: 'leads' | 'clients' | 'events' | 'vendors') => {
    if (type === 'leads') {
      convertToCSV(leads, 'AR-Luxury-Leads-Registry');
    } else if (type === 'clients') {
      convertToCSV(clients, 'AR-Elite-Clients-Database');
    } else if (type === 'events') {
      convertToCSV(events, 'AR-Active-Production-Mandates');
    } else if (type === 'vendors') {
      convertToCSV(vendors, 'AR-Contractors-Specialists-Index');
    }
  };

  // Dynamic analytic metrics
  const totalLeadsCount = leads.length;
  const convertedLeadsCount = leads.filter(l => l.status === 'Converted').length;
  const conversionRateRaw = totalLeadsCount > 0 ? (convertedLeadsCount / totalLeadsCount) * 100 : 0;

  // Source Distribution Recharts
  const sourceDist = leads.reduce((acc: any, curr) => {
    const src = curr.source || 'Other';
    acc[src] = (acc[src] || 0) + 1;
    return acc;
  }, {});

  const sourceChartData = Object.keys(sourceDist).map(key => ({
    name: key,
    value: sourceDist[key]
  }));

  const COLORS = ['#D4AF37', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#14B8A6'];

  // Timetable metrics (leads by status)
  const statusDist = leads.reduce((acc: any, curr) => {
    const stat = curr.status || 'New';
    acc[stat] = (acc[stat] || 0) + 1;
    return acc;
  }, {});

  const statusChartData = Object.keys(statusDist).map(key => ({
     name: key,
     leads: statusDist[key]
  }));

  // Budget summaries
  const totalInvoicedSum = invoices.reduce((s, i) => s + (i.totalAmount || 0), 0);
  const totalClearedSum = invoices.reduce((s, i) => s + (i.amountPaid || 0), 0);

  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold mb-2">Decision Intelligence Hub</p>
           <h2 className="text-3xl font-serif font-bold italic">Analytical & <span className="gold-gradient">Consolidated Reports</span></h2>
        </div>
        
        {/* Date Filter selector */}
        <div className="flex items-center gap-3 bg-zinc-900 border border-white/5 rounded-xl px-5 py-3">
           <Sliders size={14} className="text-[#D4AF37]" />
           <select 
             value={dateRange}
             onChange={(e) => setDateRange(e.target.value)}
             className="bg-transparent text-[10px] uppercase font-bold tracking-widest text-white outline-none"
           >
              <option value="All Time" className="bg-zinc-950">ALL HISTORIC RUNS</option>
              <option value="This Quarter" className="bg-zinc-950">THIS FINANCIAL QUARTER</option>
              <option value="This Month" className="bg-zinc-950">CURRENT CALENDAR MONTH</option>
           </select>
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-white/30 font-serif italic">Aggregating analytical intelligence databases...</div>
      ) : (
         <div className="space-y-12">
            
            {/* KPI matrix layout */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               <div className="luxury-card p-8 border-white/5 bg-zinc-900/10 rounded-2xl">
                  <span className="text-[8px] uppercase tracking-widest text-white/30 font-bold block mb-1">Conversion Efficiency</span>
                  <h4 className="text-3xl font-serif font-bold gold-gradient italic leading-none">{conversionRateRaw.toFixed(1)}%</h4>
                  <p className="text-[10px] text-white/40 mt-3">{convertedLeadsCount} Converted out of {totalLeadsCount} Inquiries</p>
               </div>

               <div className="luxury-card p-8 border-white/5 bg-zinc-900/10 rounded-2xl">
                  <span className="text-[8px] uppercase tracking-widest text-white/30 font-bold block mb-1">Elite Clients Portfolio</span>
                  <h4 className="text-3xl font-serif font-bold text-white italic leading-none">{clients.length} Master Accounts</h4>
                  <p className="text-[10px] text-emerald-400 mt-3">Active CRM databases synchronized</p>
               </div>

               <div className="luxury-card p-8 border-white/5 bg-zinc-900/10 rounded-2xl">
                  <span className="text-[8px] uppercase tracking-widest text-white/30 font-bold block mb-1">Production Milestones</span>
                  <h4 className="text-3xl font-serif font-bold text-white italic leading-none">{events.length} Live Stages</h4>
                  <p className="text-[10px] text-white/40 mt-3">{events.filter(e => e.status === 'Planning').length} in stage concept drafts</p>
               </div>

               <div className="luxury-card p-8 border-white/5 bg-zinc-900/10 rounded-2xl">
                  <span className="text-[8px] uppercase tracking-widest text-white/30 font-bold block mb-1">Vetted Specialists Roster</span>
                  <h4 className="text-3xl font-serif font-bold text-white italic leading-none">{vendors.length} Contractors</h4>
                  <p className="text-[10px] text-white/40 mt-3">Decorators, Sounds, Celebrities curated</p>
               </div>
            </div>

            {/* Graphics Analysis charts (using Recharts) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
               {/* Lead Inflow Status Chart */}
               <div className="luxury-card p-10 border-white/5 bg-zinc-950 rounded-3xl space-y-6">
                  <div>
                     <h4 className="text-lg font-serif font-bold italic text-white">Lead Funnel Distribution</h4>
                     <p className="text-xs text-white/40">Inflow pipeline sorted by operational stage gate</p>
                  </div>
                  <div className="h-[280px] w-full font-sans">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={statusChartData}>
                           <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                           <XAxis dataKey="name" stroke="#555" fontSize={9} tickLine={false} />
                           <YAxis stroke="#555" fontSize={9} />
                           <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#222', borderRadius: '12px' }} />
                           <Bar dataKey="leads" fill="#D4AF37" radius={[4, 4, 0, 0]} barSize={25} />
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
               </div>

               {/* Inquiries Source Pie map */}
               <div className="luxury-card p-10 border-white/5 bg-zinc-950 rounded-3xl space-y-6">
                  <div>
                     <h4 className="text-lg font-serif font-bold italic text-white">Digital Inbound Sources weightings</h4>
                     <p className="text-xs text-white/40">Acquisition performance weights for lead tracking</p>
                  </div>
                  <div className="h-[280px] w-full font-sans flex flex-col md:flex-row items-center justify-between gap-4">
                     <div className="h-full w-full md:w-1/2">
                        <ResponsiveContainer width="100%" height="100%">
                           <RePieChart>
                              <Pie
                                 data={sourceChartData}
                                 cx="50%"
                                 cy="50%"
                                 innerRadius={60}
                                 outerRadius={80}
                                 paddingAngle={5}
                                 dataKey="value"
                              >
                                 {sourceChartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                 ))}
                              </Pie>
                              <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#222', borderRadius: '12px' }} />
                           </RePieChart>
                        </ResponsiveContainer>
                     </div>
                     <div className="w-full md:w-1/2 space-y-3">
                        {sourceChartData.map((data, index) => (
                           <div key={index} className="flex justify-between text-xs border-b border-white/5 pb-2">
                              <div className="flex items-center gap-2">
                                 <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                                 <span className="text-white/60">{data.name}</span>
                              </div>
                              <span className="text-white font-bold">{data.value} enquiries</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

            {/* Elite Spreadsheet Matrix Export Command Center */}
            <div className="luxury-card p-12 border-white/10 rounded-[2.5rem] bg-gradient-to-br from-zinc-950 via-zinc-950 to-[#D4AF37]/5 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl"></div>
               
               <div className="max-w-2xl space-y-4 mb-10">
                  <div className="flex items-center gap-3">
                     <Award className="text-[#D4AF37]" size={20} />
                     <span className="text-[10px] uppercase font-mono font-bold text-[#D4AF37] tracking-[0.3em]">Accounting Excel Output Panel</span>
                  </div>
                  <h3 className="text-3xl font-serif font-bold italic leading-tight">Master Ledger <span className="gold-gradient">Spreadsheet Export</span> Panel</h3>
                  <p className="text-xs text-white/50 leading-relaxed font-serif italic">
                     Compile securely validated Microsoft Excel CSV ledger sheets of your company databases. Fully formatted with sanitized properties, ready for import into enterprise CRM databases or accounting solutions.
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="p-6 bg-zinc-950 border border-white/5 rounded-2xl space-y-4 flex flex-col justify-between hover:border-primary-gold/30 transition-all">
                     <div>
                        <h4 className="text-sm font-bold text-white mb-2">Inquiries Registry (Leads)</h4>
                        <p className="text-[10px] text-white/40 font-serif leading-relaxed">Contains client budgets, target event types, contact hotline paths, and assigned sales representatives.</p>
                     </div>
                     <button 
                       onClick={() => handleExportCategory('leads')}
                       className="w-full py-3 border border-white/10 hover:border-[#D4AF37]/40 hover:text-[#D4AF37] rounded-xl text-[9px] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2"
                     >
                        <Download size={12} /> Compile Sheets
                     </button>
                  </div>

                  <div className="p-6 bg-zinc-950 border border-white/5 rounded-2xl space-y-4 flex flex-col justify-between hover:border-primary-gold/30 transition-all">
                     <div>
                        <h4 className="text-sm font-bold text-white mb-2">Master Client Database</h4>
                        <p className="text-[10px] text-white/40 font-serif leading-relaxed">Details comprehensive client accounts lists, primary addresses, corporate partners, and total contracted revenue.</p>
                     </div>
                     <button 
                       onClick={() => handleExportCategory('clients')}
                       className="w-full py-3 border border-white/10 hover:border-[#D4AF37]/40 hover:text-[#D4AF37] rounded-xl text-[9px] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2"
                     >
                        <Download size={12} /> Compile Sheets
                     </button>
                  </div>

                  <div className="p-6 bg-zinc-950 border border-white/5 rounded-2xl space-y-4 flex flex-col justify-between hover:border-primary-gold/30 transition-all">
                     <div>
                        <h4 className="text-sm font-bold text-white mb-2">Event Production Registries</h4>
                        <p className="text-[10px] text-white/40 font-serif leading-relaxed">Compiles hourly timelines, task checklists, laser requirements, and assigned general operations managers.</p>
                     </div>
                     <button 
                       onClick={() => handleExportCategory('events')}
                       className="w-full py-3 border border-white/10 hover:border-[#D4AF37]/40 hover:text-[#D4AF37] rounded-xl text-[9px] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2"
                     >
                        <Download size={12} /> Compile Sheets
                     </button>
                  </div>

                  <div className="p-6 bg-zinc-950 border border-white/5 rounded-2xl space-y-4 flex flex-col justify-between hover:border-primary-gold/30 transition-all">
                     <div>
                        <h4 className="text-sm font-bold text-white mb-2">Contractors Catalog (Vendors)</h4>
                        <p className="text-[10px] text-white/40 font-serif leading-relaxed">Secure register of decorator contacts, celebrity rates list, sound crews, system logs, and partner reviews.</p>
                     </div>
                     <button 
                       onClick={() => handleExportCategory('vendors')}
                       className="w-full py-3 border border-white/10 hover:border-[#D4AF37]/40 hover:text-[#D4AF37] rounded-xl text-[9px] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2"
                     >
                        <Download size={12} /> Compile Sheets
                     </button>
                  </div>
               </div>
            </div>

         </div>
      )}
    </div>
  );
}
