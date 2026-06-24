import React, { useState, useEffect } from 'react';
import { 
  Briefcase, Calendar, MapPin, DollarSign, User, FileText,
  CheckSquare, Play, Clock, ChevronDown, CheckCircle, ListTodo, Plus, Trash, X
} from 'lucide-react';
import { db, collection, getDocs, updateDoc, doc, setDoc, addDoc, deleteDoc, serverTimestamp } from '@/src/services/firebase';
import { EventRecord, EventStatus, EventChecklistItem, EventTimelineItem } from './types';

interface EventsTabProps {
  currentRole: string;
  userEmail: string;
}

export default function EventsTab({ currentRole, userEmail }: EventsTabProps) {
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<EventRecord | null>(null);

  // Editing forms state
  const [isEditing, setIsEditing] = useState(false);
  const [venue, setVenue] = useState('');
  const [budget, setBudget] = useState('');
  const [eventManager, setEventManager] = useState('');
  const [status, setStatus] = useState<EventStatus>('Planning');
  const [procNotes, setProcNotes] = useState('');
  const [artistNotes, setArtistNotes] = useState('');
  const [stageNotes, setStageNotes] = useState('');
  const [logistics, setLogistics] = useState('');
  const [hospitality, setHospitality] = useState('');
  const [report, setReport] = useState('');

  // Add Item to sub-arrays
  const [newChecklistText, setNewChecklistText] = useState('');
  const [newTimelineTime, setNewTimelineTime] = useState('');
  const [newTimelineText, setNewTimelineText] = useState('');

  const isReadOnly = currentRole === 'Read-Only User';

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setIsLoading(true);
    try {
      const snap = await getDocs(collection(db, 'events'));
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as EventRecord));
      setEvents(list);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenEdit = (ev: EventRecord) => {
    setSelectedEvent(ev);
    setVenue(ev.venue || '');
    setBudget(ev.budget || '');
    setEventManager(ev.eventManager || '');
    setStatus(ev.status || 'Planning');
    setProcNotes(ev.productionRequirements || '');
    setArtistNotes(ev.artistRequirements || '');
    setStageNotes(ev.stageRequirements || '');
    setLogistics(ev.logisticsTracking || '');
    setHospitality(ev.hospitalityTracking || '');
    setReport(ev.completionReport || '');
    setIsEditing(true);
  };

  const handleSaveEventDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly || !selectedEvent) return;

    try {
      const docRef = doc(db, 'events', selectedEvent.id);
      const payload = {
        venue,
        budget,
        eventManager,
        status,
        productionRequirements: procNotes,
        artistRequirements: artistNotes,
        stageRequirements: stageNotes,
        logisticsTracking: logistics,
        hospitalityTracking: hospitality,
        completionReport: report,
        updatedAt: new Date().toISOString()
      };

      await updateDoc(docRef, payload);

      await addDoc(collection(db, 'activity_logs'), {
        user: 'AR System',
        userEmail: userEmail,
        action: 'Modify Event',
        details: `Saved detailed orchestration specs for ${selectedEvent.name}`,
        timestamp: serverTimestamp()
      });

      setIsEditing(false);
      fetchEvents();
      setSelectedEvent({ ...selectedEvent, ...payload } as EventRecord);
      alert('Orchestration specifics saved securely!');
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle checks item
  const handleToggleChecklist = async (ev: EventRecord, itemIdx: number) => {
    if (isReadOnly) return;
    const updatedChecklist = [...ev.checklist];
    updatedChecklist[itemIdx].done = !updatedChecklist[itemIdx].done;

    try {
      await updateDoc(doc(db, 'events', ev.id), { checklist: updatedChecklist });
      fetchEvents();
      if (selectedEvent?.id === ev.id) {
        setSelectedEvent({ ...selectedEvent, checklist: updatedChecklist });
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Add items checklist
  const handleAddChecklistItem = async () => {
    if (!selectedEvent || !newChecklistText || isReadOnly) return;
    const newItem: EventChecklistItem = {
      id: `chk-${Date.now()}`,
      task: newChecklistText,
      done: false
    };
    const updatedChecklist = [...(selectedEvent.checklist ?? []), newItem];

    try {
      await updateDoc(doc(db, 'events', selectedEvent.id), { checklist: updatedChecklist });
      setNewChecklistText('');
      fetchEvents();
      setSelectedEvent({ ...selectedEvent, checklist: updatedChecklist });
    } catch (err) {
      console.error(err);
    }
  };

  // Add items timeline
  const handleAddTimelineItem = async () => {
    if (!selectedEvent || !newTimelineTime || !newTimelineText || isReadOnly) return;
    const newItem: EventTimelineItem = {
      id: `t-${Date.now()}`,
      time: newTimelineTime,
      activity: newTimelineText
    };
    const updatedTimeline = [...(selectedEvent.timeline ?? []), newItem];

    try {
      await updateDoc(doc(db, 'events', selectedEvent.id), { timeline: updatedTimeline });
      setNewTimelineTime('');
      setNewTimelineText('');
      fetchEvents();
      setSelectedEvent({ ...selectedEvent, timeline: updatedTimeline });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-12 animate-fadeIn">
      <div>
         <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold mb-2">Orchestration & Rigging</p>
         <h2 className="text-3xl font-serif font-bold italic">Active <span className="gold-gradient">Event Mandates</span> ({events.length})</h2>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-white/30 font-serif italic">Loading live event registers...</div>
      ) : (
        <div className="grid grid-cols-1 xl:get-col grid-cols-3 gap-10">
           
           {/* Events Registry List Table */}
           <div className="xl:col-span-2 space-y-6">
              <div className="luxury-card p-8 border-white/5 rounded-3xl">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-bold border-b border-white/5">
                          <tr>
                             <th className="pb-6">Event Mandate & Timeline</th>
                             <th className="pb-6">Assigned Liaison</th>
                             <th className="pb-6">Location Target</th>
                             <th className="pb-6">Status</th>
                             <th className="pb-6 text-right">Action Log</th>
                          </tr>
                       </thead>
                       <tbody className="text-xs">
                          {events.map((ev) => (
                             <tr 
                               key={ev.id}
                               onClick={() => setSelectedEvent(ev)}
                               className={`border-b border-white/5 cursor-pointer hover:bg-white/[0.01] transition-all ${selectedEvent?.id === ev.id ? 'bg-white/[0.02]' : ''}`}
                             >
                                <td className="py-6">
                                   <div className="font-bold text-white text-sm mb-1">{ev.name}</div>
                                   <div className="flex items-center gap-2">
                                      <Calendar size={12} className="text-[#D4AF37]/50" />
                                      <span className="text-[10px] text-white/40 tracking-wider font-mono">{ev.eventDate}</span>
                                   </div>
                                </td>
                                <td className="py-6 font-medium text-white/60">
                                   {ev.eventManager || 'None'}
                                </td>
                                <td className="py-6 font-serif italic text-white/50 text-base leading-none">
                                   {ev.venue}
                                </td>
                                <td className="py-6">
                                   <span className={`px-2.5 py-1 text-[8px] font-bold rounded-full uppercase tracking-wider ${
                                      ev.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' :
                                      ev.status === 'Planning' ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20' :
                                      'bg-blue-500/10 text-blue-400'
                                   }`}>
                                      {ev.status}
                                   </span>
                                </td>
                                <td className="py-6 text-right">
                                   <button 
                                     onClick={() => handleOpenEdit(ev)}
                                     className="p-2.5 border border-white/5 hover:border-[#D4AF37]/30 hover:text-[#D4AF37] rounded-xl text-white/30 text-[10px] transition-all"
                                   >
                                      Edit Specs
                                   </button>
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>

              {/* Show check logs */}
              {selectedEvent && (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Checklist */}
                    <div className="luxury-card p-8 border-white/5 rounded-3xl space-y-6">
                       <h4 className="text-lg font-serif font-bold italic text-white flex items-center gap-3">
                          <CheckSquare size={16} className="text-[#D4AF37]" /> Orchestration Check List
                       </h4>
                       <div className="space-y-4 max-h-[220px] overflow-y-auto">
                          {(selectedEvent.checklist ?? []).map((item, idx) => (
                             <div 
                               key={item.id}
                               onClick={() => handleToggleChecklist(selectedEvent, idx)}
                               className="flex items-start gap-4 cursor-pointer hover:bg-white/[0.01] p-2 rounded-lg"
                             >
                                <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                                   item.done ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-400' : 'border-white/10 text-transparent'
                                }`}>
                                   <CheckCircle size={12} />
                                </div>
                                <span className={`text-xs ${item.done ? 'line-through text-white/20' : 'text-white/60 font-serif'}`}>
                                   {item.task}
                                </span>
                             </div>
                          ))}
                       </div>
                       {!isReadOnly && (
                          <div className="flex gap-2">
                             <input 
                               type="text"
                               placeholder="Add custom checklist action..."
                               value={newChecklistText}
                               onChange={(e) => setNewChecklistText(e.target.value)}
                               className="flex-grow bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none text-white focus:border-primary-gold/40 placeholder:text-white/15"
                             />
                             <button onClick={handleAddChecklistItem} className="btn-gold !p-2 px-4 rounded-xl text-[9px] uppercase font-bold">+</button>
                          </div>
                       )}
                    </div>

                    {/* Timeline run lines */}
                    <div className="luxury-card p-8 border-white/5 rounded-3xl space-y-6">
                       <h4 className="text-lg font-serif font-bold italic text-white flex items-center gap-3">
                          <Clock size={16} className="text-[#D4AF37]" /> Hourly Run Lines
                       </h4>
                       <div className="space-y-4 max-h-[220px] overflow-y-auto">
                          {(selectedEvent.timeline ?? []).map((item) => (
                             <div key={item.id} className="flex gap-4 items-start border-l-2 border-[#D4AF37]/20 pl-4 py-1">
                                <span className="font-mono text-[10px] text-[#D4AF37] font-bold">{item.time}</span>
                                <span className="text-xs text-white/50">{item.activity}</span>
                             </div>
                          ))}
                       </div>
                       {!isReadOnly && (
                          <div className="space-y-2">
                             <div className="grid grid-cols-3 gap-2">
                                <input 
                                  type="text"
                                  placeholder="e.g. 19:30"
                                  value={newTimelineTime}
                                  onChange={(e) => setNewTimelineTime(e.target.value)}
                                  className="bg-white/[0.02] border border-white/10 rounded-xl px-3 py-2 text-xs outline-none text-white focus:border-primary-gold/40 placeholder:text-white/10"
                                />
                                <input 
                                  type="text"
                                  placeholder="Action activity..."
                                  value={newTimelineText}
                                  onChange={(e) => setNewTimelineText(e.target.value)}
                                  className="col-span-2 bg-white/[0.02] border border-white/10 rounded-xl px-3 py-2 text-xs outline-none text-white focus:border-primary-gold/40 placeholder:text-white/10"
                                />
                             </div>
                             <button 
                               onClick={handleAddTimelineItem} 
                               className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 py-2 rounded-xl text-[9px] tracking-widest uppercase font-bold"
                             >
                                Commit Hourly Marker
                             </button>
                          </div>
                       )}
                    </div>
                 </div>
              )}
           </div>

           {/* Event orchestration details drawer */}
           <div className="luxury-card p-10 border-white/5 rounded-3xl min-h-[500px]">
              {selectedEvent ? (
                <div className="space-y-8">
                   <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-3 py-1 rounded-md">Event Manifest</span>
                      <h3 className="text-2xl font-serif font-bold italic mt-4">{selectedEvent.name}</h3>
                      <p className="text-xs text-white/40 mt-1 uppercase tracking-wider font-bold">Managed by {selectedEvent.eventManager}</p>
                   </div>

                   <div className="space-y-6 pt-6 border-t border-white/5">
                      <div className="space-y-1">
                         <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Production Specifications:</span>
                         <p className="text-xs text-white/70 italic leading-relaxed font-serif bg-white/[0.01] border border-white/5 p-4 rounded-xl">
                            {selectedEvent.productionRequirements || 'None specified.'}
                         </p>
                      </div>

                      <div className="space-y-1">
                         <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block">Artist & Roster Demands:</span>
                         <p className="text-xs text-white/70 italic leading-relaxed font-serif bg-white/[0.01] border border-white/5 p-4 rounded-xl">
                            {selectedEvent.artistRequirements || 'None specified.'}
                         </p>
                      </div>

                      <div className="space-y-1">
                         <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Security & Stage Rigging:</span>
                         <p className="text-xs text-white/70 italic leading-relaxed font-serif bg-white/[0.01] border border-white/5 p-4 rounded-xl">
                            {selectedEvent.stageRequirements || 'None specified.'}
                         </p>
                      </div>

                      <div className="space-y-1">
                         <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">VIP Logistics Trackings:</span>
                         <p className="text-xs text-white/70 italic leading-relaxed font-serif bg-white/[0.01] border border-white/5 p-4 rounded-xl">
                            {selectedEvent.logisticsTracking || 'None specified.'}
                         </p>
                      </div>

                      <div className="space-y-1">
                         <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Tailored Hospitality & butler Logs:</span>
                         <p className="text-xs text-white/70 italic leading-relaxed font-serif bg-white/[0.01] border border-white/5 p-4 rounded-xl">
                            {selectedEvent.hospitalityTracking || 'None specified.'}
                         </p>
                      </div>

                      {selectedEvent.status === 'Completed' && (
                         <div className="space-y-1">
                            <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-bold block">Post-Completion Summary:</span>
                            <p className="text-xs text-emerald-300/80 italic leading-relaxed font-serif p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                               {selectedEvent.completionReport || 'Waiting for completion review.'}
                            </p>
                         </div>
                      )}
                   </div>

                   <button 
                     onClick={() => handleOpenEdit(selectedEvent)}
                     disabled={isReadOnly}
                     className="w-full btn-gold !py-4 rounded-xl text-xs uppercase tracking-widest font-bold font-sans disabled:opacity-20"
                   >
                      Redefine Orchestration specs
                   </button>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-white/10 py-20">
                   <Briefcase size={40} className="mb-4 text-[#D4AF37]/35 animate-pulse" />
                   <p className="font-serif italic text-sm">Select an active production ledger card to modify specifications, timelines, or requirements logs.</p>
                </div>
              )}
           </div>

        </div>
      )}

      {/* DETAILED SPECIFICATION EDITOR DIALOG */}
      {isEditing && selectedEvent && (
         <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6 overflow-y-auto animate-fadeIn">
            <div className="luxury-card max-w-2xl w-full p-10 border-white/10 bg-zinc-950 rounded-[2.5rem] my-10">
               <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-serif font-bold italic text-white flex items-center gap-2">
                     Revamp Event Rigging Specs
                  </h3>
                  <button onClick={() => setIsEditing(false)} className="text-white/45 hover:text-white"><X size={18} /></button>
               </div>

               <form onSubmit={handleSaveEventDetails} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Target Venue / Location</label>
                        <input 
                           type="text" value={venue} onChange={(e) => setVenue(e.target.value)}
                           className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none text-white focus:border-[#D4AF37]/40"
                        />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block">Event Budget Contract Max</label>
                        <input 
                           type="text" value={budget} onChange={(e) => setBudget(e.target.value)}
                           className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none text-[#D4AF37] focus:border-[#D4AF37]/40"
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Liaison Chief / Manager</label>
                        <input 
                           type="text" value={eventManager} onChange={(e) => setEventManager(e.target.value)}
                           className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none text-white focus:border-[#D4AF37]/40"
                        />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Operations Gate Status</label>
                        <select 
                           value={status} onChange={(e) => setStatus(e.target.value as EventStatus)}
                           className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2 text-xs outline-none text-white focus:border-[#D4AF37]/40"
                        >
                           <option value="Planning" className="bg-zinc-950">Draft Planning</option>
                           <option value="Vendor Assigned" className="bg-zinc-950">Contractors Hired</option>
                           <option value="Production Live" className="bg-zinc-950">Active Rigging Setup</option>
                           <option value="Executing" className="bg-zinc-950">Show In Progress</option>
                           <option value="Completed" className="bg-zinc-950">Fully Concluded</option>
                           <option value="Cancelled" className="bg-zinc-950">Cancelled / Aborted</option>
                        </select>
                     </div>
                  </div>

                  <div className="space-y-1">
                     <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Production & Laser/Truss Rigging Specs</label>
                     <textarea 
                        rows={2} value={procNotes} onChange={(e) => setProcNotes(e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2 text-xs outline-none text-white focus:border-[#D4AF37]/40 font-serif"
                     />
                  </div>

                  <div className="space-y-1">
                     <label className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block">Artist & Roster Private Demands</label>
                     <textarea 
                        rows={2} value={artistNotes} onChange={(e) => setArtistNotes(e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2 text-xs outline-none text-white focus:border-[#D4AF37]/40 font-serif"
                     />
                  </div>

                  <div className="space-y-1">
                     <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Stage & Chandelier Rigging Security Details</label>
                     <textarea 
                        rows={2} value={stageNotes} onChange={(e) => setStageNotes(e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2 text-xs outline-none text-white focus:border-[#D4AF37]/40 font-serif"
                     />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">VIP Logistics fleet</label>
                        <input 
                           type="text" value={logistics} onChange={(e) => setLogistics(e.target.value)}
                           className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none text-white focus:border-[#D4AF37]/40"
                        />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold block">Personal butler schedules</label>
                        <input 
                           type="text" value={hospitality} onChange={(e) => setHospitality(e.target.value)}
                           className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none text-white focus:border-[#D4AF37]/40"
                        />
                     </div>
                  </div>

                  <div className="space-y-1">
                     <label className="text-[9px] uppercase tracking-widest text-emerald-400 font-bold block">Client Orchestration Completion Report</label>
                     <textarea 
                        rows={2} value={report} onChange={(e) => setReport(e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-2 text-xs outline-none text-white focus:border-emerald-500/40 font-serif text-emerald-300"
                        placeholder="Save detailed performance reviews and guest consensus log..."
                     />
                  </div>

                  <button 
                     type="submit"
                     className="w-full btn-gold !py-4.5 mt-4 font-bold uppercase tracking-widest"
                  >
                     Lock & Deploy Rigging Guidelines
                  </button>
               </form>
            </div>
         </div>
      )}
    </div>
  );
}
