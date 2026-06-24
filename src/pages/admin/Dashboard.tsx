import React, { useState, useEffect } from 'react';
import { 
  Users, Briefcase, LayoutDashboard, FileText, Settings, LogOut, 
  ChevronRight, TrendingUp, Clock, CheckCircle, DollarSign, Bell, 
  Search, Filter, Calendar, MoreVertical, Activity, AlertCircle, ShieldCheck
} from 'lucide-react';
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
import { db, auth, collection, query, orderBy, limit, getDocs, doc, getDoc, onSnapshot, serverTimestamp, addDoc } from '@/src/services/firebase';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { handleFirestoreError, OperationType } from '@/src/lib/firestoreUtils';
import { seedInitialDatabase, bootstrapCurrentActiveAdmin } from '@/src/services/dbSeeder';

// Import newly created modular CRM Components
import LeadsTab from './LeadsTab';
import ClientsTab from './ClientsTab';
import EventsTab from './EventsTab';
import VendorsTab from './VendorsTab';
import FinancialsTab from './FinancialsTab';
import ReportsTab from './ReportsTab';

// Core imports
import { Lead, EventRecord, FollowUp, ActivityLog, Invoice } from './types';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Authenticated Profile States
  const [userEmail, setUserEmail] = useState('videshvj@gmail.com');
  const [adminName, setAdminName] = useState('AR ADMINISTRATOR');
  const [adminRole, setAdminRole] = useState('Super Admin'); // Defaults to Super Admin for bootstrapped account

  // Master States for Overview panel
  const [leads, setLeads] = useState<Lead[]>([]);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [followups, setFollowups] = useState<FollowUp[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    // 1. Initialise core database seeder on boot if needed
    seedInitialDatabase();

    const isGoogleOAuth = localStorage.getItem('ar_google_oauthed') === 'true';
    const isLocal = localStorage.getItem('ar_local_session') === 'true';
    
    if (isGoogleOAuth) {
      setUserEmail(localStorage.getItem('ar_google_oauth_email') || 'arevents@arevents.vip');
      setAdminName(localStorage.getItem('ar_google_oauth_name') || 'Google Admin');
      setAdminRole('Super Admin');
      setIsLoading(false);
      return;
    }

    if (isLocal) {
      setUserEmail('arevents@arevents.vip');
      setAdminName('AREVENTS CENTRAL');
      setAdminRole('Super Admin');
      setIsLoading(false);
      return;
    }

    const unsubAuth = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate('/admin/login');
      } else {
        const email = user.email || 'videshvj@gmail.com';
        setUserEmail(email);

        // Bootstrap current user email into admin directory
        await bootstrapCurrentActiveAdmin(user.uid, email);

        // Fetch exact assigned administrative privileges from db
        try {
          const docRef = doc(db, 'admins', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setAdminName(data.name || email.split('@')[0].toUpperCase());
            setAdminRole(data.role || 'Super Admin');
          } else {
            // Fallback for primary bootstrapped email
            if (email === 'videshvj@gmail.com') {
              setAdminRole('Super Admin');
              setAdminName('VIDESH VJ (PRINCIPAL)');
            } else {
              setAdminRole('Read-Only User');
              setAdminName(email.split('@')[0].toUpperCase());
            }
          }
        } catch (err) {
          console.error('Error fetching admin details:', err);
        }
        setIsLoading(false);
      }
    });

    return () => unsubAuth();
  }, [navigate]);

  // Synchronise Overview Realtime Metrics
  useEffect(() => {
    if (isLoading) return;

    // Realtime Leads sync
    const unsubLeads = onSnapshot(collection(db, 'leads'), (snap) => {
      const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead));
      setLeads(list);
    });

    // Realtime Active Events sync
    const unsubEvents = onSnapshot(collection(db, 'events'), (snap) => {
      const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as EventRecord));
      setEvents(list);
    });

    // Realtime Pending follow-ups sync
    const unsubFollowups = onSnapshot(collection(db, 'followups'), (snap) => {
      const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as FollowUp));
      list.sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      setFollowups(list);
    });

    // Realtime System Audit logs sync
    const qLogs = query(collection(db, 'activity_logs'), orderBy('timestamp', 'desc'), limit(6));
    const unsubLogs = onSnapshot(qLogs, (snap) => {
      const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as ActivityLog));
      setActivityLogs(list);
    }, (err) => {
      console.warn("Audit logs telemetry skipped due to initial permissions rule propagation.", err);
    });

    // Realtime Accounting ledger sync
    const unsubInvoices = onSnapshot(collection(db, 'invoices'), (snap) => {
      const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Invoice));
      setInvoices(list);
    });

    return () => {
      unsubLeads();
      unsubEvents();
      unsubFollowups();
      unsubLogs();
      unsubInvoices();
    };
  }, [isLoading]);

  const handleSignOut = async () => {
    localStorage.removeItem('ar_local_session');
    localStorage.removeItem('ar_google_oauthed');
    localStorage.removeItem('ar_google_oauth_email');
    localStorage.removeItem('ar_google_oauth_name');
    localStorage.removeItem('ar_google_oauth_picture');
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("Sign out err:", e);
    }
    navigate('/admin/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-b-2 border-[#D4AF37] rounded-full animate-spin"></div>
        <p className="text-white/40 font-serif italic text-xs tracking-wider">Accessing administrative boards...</p>
      </div>
    );
  }

  // Calculate high-fidelity dashboard metrics dynamically
  const pendingFollowups = followups.filter(f => f.status === 'Pending');
  const activeEventCount = events.filter(e => ['Planning', 'Vendor Assigned', 'Production Live', 'Executing'].includes(e.status)).length;
  const approvedPaymentsVal = invoices.reduce((sum, item) => sum + (item.amountPaid || 0), 0);

  const stats = [
    { label: 'Total Inbound Mandates', value: leads.length.toString(), icon: Users, color: 'text-[#D4AF37]', trend: 'Active Ledger' },
    { label: 'Active Productions', value: activeEventCount.toString(), icon: Clock, color: 'text-amber-400', trend: 'Orchestrating' },
    { label: 'Approved Ingress Val', value: `₹${(approvedPaymentsVal / 100000).toFixed(1)}L`, icon: DollarSign, color: 'text-emerald-400', trend: 'Cleared' },
    { label: 'Pending Action Items', value: pendingFollowups.length.toString(), icon: Activity, color: 'text-blue-400', trend: 'Liaison Desk' },
  ];

  const sidebarItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Leads', icon: Users },
    { name: 'Clients', icon: Users },
    { name: 'Events', icon: Briefcase },
    { name: 'Vendors', icon: Settings },
    { name: 'Financials', icon: DollarSign },
    { name: 'Reports', icon: FileText }
  ];

  return (
    <div className="flex min-h-screen bg-[#050505] text-white overflow-hidden font-sans">
      
      {/* Dynamic Left sidebar layout */}
      <aside className="w-64 border-r border-white/5 flex flex-col justify-between bg-black/60 backdrop-blur-3xl shrink-0">
        <div>
          <div className="p-8 text-center border-b border-white/5">
             <span className="font-serif font-bold text-3xl italic gold-gradient block mb-1">AR</span>
             <p className="text-[8px] uppercase tracking-[0.4em] text-white/30 font-bold">Events & Celebrity Mgmt</p>
          </div>

          <div className="p-6">
             <p className="px-3 text-[9px] uppercase tracking-[0.3em] text-white/20 font-bold mb-4 font-mono">Control Panel</p>
             <nav className="space-y-1.5">
                {sidebarItems.map((item) => (
                   <button 
                     key={item.name}
                     onClick={() => {
                       setActiveTab(item.name);
                       // Quick analytical log sync
                     }}
                     className={cn(
                       "w-full flex items-center justify-between px-3 py-3 rounded-xl text-[9px] uppercase tracking-[0.25em] font-bold transition-all duration-300",
                       activeTab === item.name 
                         ? "bg-[#D4AF37] text-black shadow-[0_0_20px_rgba(212,175,55,0.15)]" 
                         : "text-white/40 hover:text-white hover:bg-white/5"
                     )}
                   >
                     <div className="flex items-center gap-3">
                        <item.icon size={13} />
                        {item.name}
                     </div>
                     {activeTab === item.name && <div className="w-1 h-1 bg-black rounded-full"></div>}
                   </button>
                ))}
             </nav>
          </div>
        </div>

        {/* User security module profile banner details */}
        <div className="p-6 border-t border-white/5">
           <div className="flex items-center gap-3 p-3 bg-white/[0.02] border border-white/5 rounded-xl mb-4">
              {localStorage.getItem('ar_google_oauthed') === 'true' && localStorage.getItem('ar_google_oauth_picture') ? (
                 <img src={localStorage.getItem('ar_google_oauth_picture') || ''} className="w-9 h-9 rounded-xl border border-[#D4AF37]/20" alt="avatar" referrerPolicy="no-referrer" />
              ) : (
                 <div className="w-9 h-9 rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 flex items-center justify-center font-serif italic text-[#D4AF37] font-bold text-sm">
                    {adminName[0]}
                 </div>
              )}
              <div className="overflow-hidden">
                 <p className="text-[10px] font-bold truncate text-white/80">{adminName}</p>
                 <span className="text-[8px] uppercase font-bold text-[#D4AF37] tracking-widest block bg-[#D4AF37]/5 px-1.5 py-0.5 rounded-md border border-[#D4AF37]/10 w-fit mt-0.5">
                    {adminRole}
                 </span>
              </div>
           </div>
           
           <button 
              onClick={handleSignOut}
              className="w-full flex items-center justify-center gap-2 py-3 bg-red-500/5 border border-red-500/10 hover:border-red-500/30 text-red-400 hover:text-red-300 rounded-xl transition-all text-[9px] uppercase tracking-widest font-bold font-sans"
           >
              <LogOut size={12} /> Terminate Session
           </button>
        </div>
      </aside>

      {/* Main viewport panels */}
      <main className="flex-grow flex flex-col p-8 lg:p-12 overflow-y-auto relative">
         <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#D4AF37]/5 blur-[120px] rounded-full -z-10"></div>

         {/* Status header banner */}
         <header className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
               <div className="w-1 h-6 bg-[#D4AF37] rounded-full"></div>
               <h1 className="text-3xl font-serif font-bold italic text-white">Board <span className="gold-gradient">{activeTab}</span></h1>
            </div>

            <div className="flex items-center gap-4">
               <div className="flex items-center gap-1.5 text-[8px] uppercase text-emerald-400 tracking-widest bg-emerald-500/5 px-3 py-1.5 rounded-full border border-emerald-500/15">
                  <ShieldCheck size={10} /> secure zero-trust sync
               </div>
               
               <div className="w-10 h-10 rounded-xl border border-white/10 p-0.5">
                  {localStorage.getItem('ar_google_oauthed') === 'true' && localStorage.getItem('ar_google_oauth_picture') ? (
                     <img src={localStorage.getItem('ar_google_oauth_picture') || ''} className="w-full h-full rounded-lg object-cover" alt="avatar" referrerPolicy="no-referrer" />
                  ) : (
                     <div className="w-full h-full rounded-lg bg-[#D4AF37]/10 flex items-center justify-center font-serif text-[#D4AF37] font-bold text-base bg-[url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200')] bg-cover"></div>
                  )}
               </div>
            </div>
         </header>

         {/* SWITCH CASE TO DISPLAY RENDER EACH CRM SUB-MODULE */}
         {activeTab === 'Overview' && (
           <div className="space-y-12 animate-fadeIn">
              
              {/* Dynamic KPI Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                 {stats.map((stat, i) => (
                    <div key={i} className="luxury-card p-8 border-white/5 relative overflow-hidden group">
                       <div className="absolute top-0 right-0 w-20 h-20 bg-white/[0.01] -rotate-45 translate-x-10 -translate-y-10 border-b border-l border-white/5"></div>
                       <div className="flex justify-between items-center mb-6">
                          <div className={cn("p-3 rounded-xl bg-black border border-white/5", stat.color)}>
                             <stat.icon size={18} />
                          </div>
                          <span className="text-[8px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-500/5 border border-emerald-500/15 px-2 py-0.5 rounded-md">{stat.trend}</span>
                       </div>
                       <div className="text-3xl font-serif font-bold mb-1 tabular-nums">{stat.value}</div>
                       <p className="text-[9px] uppercase tracking-wider text-white/30 font-bold font-sans">{stat.label}</p>
                    </div>
                 ))}
              </div>

              {/* Sub components overview charts and task logs split */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                 
                 {/* Left column - Action Follow-up reminders queue */}
                 <div className="xl:col-span-2 space-y-6">
                    <div className="luxury-card p-8 border-white/5 rounded-3xl space-y-6">
                       <div className="flex justify-between items-center">
                          <div>
                             <h3 className="text-lg font-serif font-bold italic text-white">Daily Follow-Up Reminders</h3>
                             <p className="text-xs text-white/30">Immediate callbacks and pitch briefings</p>
                          </div>
                          <span className="text-[9px] uppercase font-bold bg-[#D4AF37]/5 text-[#D4AF37] tracking-widest border border-[#D4AF37]/20 px-2.5 py-1 rounded-md">
                             {pendingFollowups.length} scheduled
                          </span>
                       </div>

                       <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
                          {pendingFollowups.length === 0 ? (
                             <div className="py-12 text-center text-white/20 italic font-serif text-sm">All callbacks completed and fully executed.</div>
                          ) : (
                             pendingFollowups.map((item) => (
                                <div key={item.id} className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex items-start justify-between gap-4 group hover:border-[#D4AF37]/25 transition-all">
                                   <div className="space-y-1">
                                      <div className="flex items-center gap-2 flex-wrap">
                                         <span className="px-2 py-0.5 bg-white/5 border border-white/5 text-[8px] uppercase tracking-wider font-bold rounded text-white/50">{item.type}</span>
                                         <span className="text-xs font-semibold text-[#D4AF37] font-serif">{item.leadName}</span>
                                      </div>
                                      <h4 className="text-sm font-serif font-bold text-white/90">{item.title}</h4>
                                      <p className="text-xs text-white/40 leading-relaxed font-serif italic">"{item.notes}"</p>
                                   </div>
                                   <div className="text-right shrink-0">
                                      <p className="text-xs text-white font-serif">{item.date}</p>
                                      <p className="text-[10px] text-white/40 font-mono mt-0.5">{item.time}</p>
                                   </div>
                                </div>
                             ))
                          )}
                       </div>
                    </div>
                 </div>

                 {/* Right column - Telemetry System audit logs */}
                 <div className="luxury-card p-8 border-white/5 rounded-3xl space-y-6">
                    <div>
                       <h3 className="text-lg font-serif font-bold italic text-white flex items-center gap-2">
                          <Activity size={16} className="text-[#D4AF37]" /> System Access Audit
                       </h3>
                       <p className="text-xs text-white/30">Admin credentials and adjustments telemetry logs</p>
                    </div>

                    <div className="space-y-4">
                       {activityLogs.length === 0 ? (
                          <div className="text-xs text-white/20 italic font-serif">Awaiting credential system telemetry logs...</div>
                       ) : (
                          activityLogs.map((log) => (
                             <div key={log.id} className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-2">
                                <div className="flex justify-between text-[9px] uppercase font-bold tracking-wider">
                                   <span className="text-[#D4AF37]">{log.action}</span>
                                   <span className="text-white/20">Just now</span>
                                </div>
                                <p className="text-xs text-white/50 font-serif leading-relaxed italic">
                                   "{log.details}"
                                </p>
                                <div className="text-[8px] text-white/25 truncate lowercase">
                                   User: {log.userEmail}
                                </div>
                             </div>
                          ))
                       )}
                    </div>
                 </div>

              </div>

           </div>
         )}

         {activeTab === 'Leads' && <LeadsTab currentRole={adminRole} userEmail={userEmail} />}
         {activeTab === 'Clients' && <ClientsTab currentRole={adminRole} userEmail={userEmail} />}
         {activeTab === 'Events' && <EventsTab currentRole={adminRole} userEmail={userEmail} />}
         {activeTab === 'Vendors' && <VendorsTab currentRole={adminRole} userEmail={userEmail} />}
         {activeTab === 'Financials' && <FinancialsTab currentRole={adminRole} userEmail={userEmail} />}
         {activeTab === 'Reports' && <ReportsTab currentRole={adminRole} />}

      </main>
    </div>
  );
}
