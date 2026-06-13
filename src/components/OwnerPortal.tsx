/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Inquiry, InquiryStatus, Puppy } from '../types';
import { FAQS, PUPPIES_DATA } from '../data/dogs';
import { 
  Key, 
  Search, 
  Trash2, 
  PhoneCall, 
  Mail, 
  Check, 
  Archive, 
  Briefcase, 
  RefreshCcw, 
  MessageSquare, 
  User, 
  MapPin, 
  Share2, 
  FolderLock, 
  CheckSquare,
  Sparkles,
  Inbox
} from 'lucide-react';

interface OwnerPortalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginStatusChange: (isLoggedIn: boolean) => void;
  isLoggedIn: boolean;
  inquiries: Inquiry[];
  setInquiries: React.Dispatch<React.SetStateAction<Inquiry[]>>;
}

const CRM_PASSCODE = 'dogdaddy';

export default function OwnerPortal({
  isOpen,
  onClose,
  onLoginStatusChange,
  isLoggedIn,
  inquiries,
  setInquiries
}: OwnerPortalProps) {
  const [passcodeInput, setPasscodeInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [breedFilter, setBreedFilter] = useState<string>('All');
  
  // Note inputs indexed by inquiry ID
  const [noteInputs, setNoteInputs] = useState<Record<string, string>>({});
  
  // Text message simulator state
  const [smsTemplateText, setSmsTemplateText] = useState('');
  const [simulatedSmsClient, setSimulatedSmsClient] = useState<Inquiry | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput.toLowerCase() === CRM_PASSCODE || passcodeInput === '1234') {
      onLoginStatusChange(true);
      setErrorMsg('');
      setPasscodeInput('');
    } else {
      setErrorMsg('Incorrect administrative passcode. Enter "dogdaddy" or "1234" to test.');
    }
  };

  const handleStatusChange = (id: string, newStatus: InquiryStatus) => {
    const updated = inquiries.map((inq) => {
      if (inq.id === id) {
        return { ...inq, status: newStatus };
      }
      return inq;
    });
    setInquiries(updated);
    localStorage.setItem('dogdaddy_inquiries', JSON.stringify(updated));
  };

  const handleSaveNote = (id: string) => {
    const noteText = noteInputs[id]?.trim() || '';
    const updated = inquiries.map((inq) => {
      if (inq.id === id) {
        return { ...inq, adminNotes: noteText };
      }
      return inq;
    });
    setInquiries(updated);
    localStorage.setItem('dogdaddy_inquiries', JSON.stringify(updated));
    alert('Admin note saved securely!');
  };

  const handleDeleteInquiry = (id: string) => {
    if (window.confirm('Are you absolute sure you want to delete this placement request ledger?')) {
      const updated = inquiries.filter((inq) => inq.id !== id);
      setInquiries(updated);
      localStorage.setItem('dogdaddy_inquiries', JSON.stringify(updated));
    }
  };

  const handleLaunchSmsTemplate = (inq: Inquiry) => {
    const message = `Hey ${inq.clientName}! This is Dog Daddy. I reviewed your custom safety application for ${inq.puppyName} (${inq.puppyBreed}) inside our Texas database. Your home profile fits perfectly! Are you available for a 5-minute HD live-video call today to introduce the puppy? Thanks!`;
    setSmsTemplateText(message);
    setSimulatedSmsClient(inq);
  };

  const handleCompleteSmsSimulation = () => {
    if (simulatedSmsClient) {
      // Auto move status to Contacted since of client outreach
      handleStatusChange(simulatedSmsClient.id, 'Contacted');
      alert(`Simulated text message sent successfully to +1 ${simulatedSmsClient.clientPhone}! Lead status automatically updated to 'Contacted'.`);
      setSimulatedSmsClient(null);
    }
  };

  // Seeding button to populate sandbox indicators
  const handleSeedInquiries = () => {
    const seedData: Inquiry[] = [
      {
        id: 'inq-seed-1',
        puppyId: 'rott-bruno',
        puppyName: 'Bruno',
        puppyBreed: 'Rottweiler',
        clientName: 'Austin Miller',
        clientEmail: 'austin.miller@texas-ranch.example.com',
        clientPhone: '5125550188',
        clientLocation: 'Austin, TX',
        ownerExperience: 'Experienced Guardian/Trainer',
        homeEnvironment: 'Acreage / Farm / Ranch',
        message: 'Looking for a reliable protection dog and companion for our livestock homestead. We have 30 fenced acres. Own GSD previously, fully trained in Schutzhund protocols. Ready to coordinate video visitation.',
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString(), // 4h ago
        status: 'New'
      },
      {
        id: 'inq-seed-2',
        puppyId: 'lab-daisy',
        puppyName: 'Daisy',
        puppyBreed: 'Labrador Retriever',
        clientName: 'Sarah Jenkins',
        clientEmail: 'sarah.j@dallasfamily.example.com',
        clientPhone: '2145550177',
        clientLocation: 'Dallas, TX',
        ownerExperience: 'Have Owned Dogs Before',
        homeEnvironment: 'House with Yard',
        message: 'Looking for a sweet girl to join our family of four! Our two children, ages 6 and 9, are extremely excited. We have a fully fenced backyard and someone works from home. Daisy looks like a perfect angel.',
        timestamp: new Date(Date.now() - 3600000 * 18).toISOString(), // 18h ago
        status: 'New'
      },
      {
        id: 'inq-seed-3',
        puppyId: 'bully-tyson',
        puppyName: 'Tyson',
        puppyBreed: 'American Bully',
        clientName: 'Caleb Rodriguez',
        clientEmail: 'caleb.rod@houstonliving.example.com',
        clientPhone: '7135550199',
        clientLocation: 'Houston, TX',
        ownerExperience: 'First-time Owner',
        homeEnvironment: 'Apartment',
        message: 'I live in a modern high-rise in Houston but active. Looking for a muscular pocket bully template. Love Tysons blue-fawn coat. Plan to take him to dog parks daily for early-age socialization.',
        timestamp: new Date(Date.now() - 86400000 * 2).toISOString(), // 2d ago
        status: 'Contacted',
        adminNotes: 'Spoke briefly on phone. Verified apartment complex is pet friendly. Scheduled FaceTime watch tomorrow at 2 PM.'
      }
    ];

    setInquiries(seedData);
    localStorage.setItem('dogdaddy_inquiries', JSON.stringify(seedData));
  };

  // Filters logic
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch = 
      inq.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.clientPhone.includes(searchTerm) ||
      inq.puppyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.clientLocation.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
    const matchesBreed = breedFilter === 'All' || inq.puppyBreed === breedFilter;

    return matchesSearch && matchesStatus && matchesBreed;
  });

  // Calculate statistics
  const statTotal = inquiries.length;
  const statNew = inquiries.filter(i => i.status === 'New').length;
  const statContacted = inquiries.filter(i => i.status === 'Contacted').length;
  const statApproved = inquiries.filter(i => i.status === 'Approved').length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-onyx-50/70 backdrop-blur-md animate-fadeIn" id="owner-crm-dialog">
      <div className="relative bg-white border-2 border-gold-300 w-full max-w-5xl rounded-[2.5rem] overflow-hidden shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto animate-zoomIn" id="crm-card-outer">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gold-100 hover:bg-gold-200 text-onyx-200 hover:text-amber-800 rounded-full transition-all border border-gold-300 cursor-pointer"
        >
          ✕
        </button>

        {!isLoggedIn ? (
          /* Login Passcode Screen */
          <div className="max-w-md mx-auto py-10 text-center" id="crm-login-box">
            
            <div className="w-12 h-12 bg-gold-100 border border-gold-300 text-amber-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm animate-pulse">
              <FolderLock className="w-6 h-6" />
            </div>

            <h3 className="font-serif text-2xl font-extrabold text-onyx-100 tracking-tight">
              Dog Daddy Lead CRM System
            </h3>
            <p className="text-xs text-onyx-200 font-semibold mt-2 leading-relaxed">
              Provide your administrative staff passcode to view database inquiries, log call notes, and schedule puppy handoffs securely.
            </p>

            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4" id="crm-login-form">
              <div>
                <input
                  type="password"
                  placeholder="Enter Password (dogdaddy)"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full text-center px-4 py-3.5 bg-gold-50/75 border-2 border-gold-200 focus:border-amber-500 focus:bg-white focus:outline-none rounded-xl text-sm text-onyx-100 font-bold placeholder-onyx-300 transition-colors"
                  autoFocus
                />
                
                {errorMsg && (
                  <p className="text-rose-600 text-xs font-mono mt-1.5 font-bold">{errorMsg}</p>
                )}
                
                <p className="text-[10px] text-amber-900 font-mono mt-3.5 bg-gold-100/50 p-2.5 rounded-lg border border-gold-200 shadow-inner">
                  💡 Hint: Enter <strong>dogdaddy</strong> to access the operational panel instantly.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-gold-400 via-amber-400 to-amber-500 hover:brightness-110 text-gold-950 font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md shadow-gold-500/10 cursor-pointer"
              >
                Launch Dashboard 🐾
              </button>
            </form>

          </div>
        ) : (
          /* Operational CRM Dashboard */
          <div className="flex flex-col space-y-6" id="crm-dashboard-workspace">
            
            {/* Header branding */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 pb-4 border-b border-gold-200">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-gold-105 border border-gold-300 text-gold-800 font-extrabold px-2.5 py-1 rounded-full font-mono uppercase shadow-inner">
                    Admin Session Active 🐾
                  </span>
                  <span className="text-xs text-onyx-300 font-semibold">• Secure Local Broker</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-onyx-100 mt-2">
                  Dog Daddy Leads Control CRM
                </h3>
              </div>

              {/* Reset/Seeder tools */}
              <div className="flex gap-2">
                <button
                  onClick={handleSeedInquiries}
                  className="px-3.5 py-2 bg-gold-100 border border-gold-300 hover:bg-gold-200 text-amber-900 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                  title="Seed pre-filled inquiries for demonstration"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  Seed Demo Data
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Wipe complete local storage inquiries database?')) {
                      setInquiries([]);
                      localStorage.removeItem('dogdaddy_inquiries');
                    }
                  }}
                  className="p-2 border border-gold-300 bg-rose-55 text-rose-600 hover:bg-rose-100 rounded-xl transition-all cursor-pointer shadow-xs"
                  title="Clear inquiries"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Micro Dashboard Statistics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="crm-stats-deck">
              <div className="bg-gold-50/70 border-2 border-gold-200 p-4 rounded-2xl shadow-sm">
                <span className="block text-[10px] font-mono text-onyx-300 uppercase tracking-wider font-bold">Total Received</span>
                <span className="text-2xl font-serif font-black text-onyx-100">{statTotal}</span>
              </div>
              <div className="bg-gold-50/70 border-2 border-gold-200 p-4 rounded-2xl relative overflow-hidden shadow-sm">
                <span className="block text-[10px] font-mono text-onyx-300 uppercase tracking-wider font-bold">Unchecked (New)</span>
                <span className={`text-2xl font-serif font-black ${statNew > 0 ? 'text-amber-800' : 'text-onyx-100'}`}>{statNew}</span>
                {statNew > 0 && (
                  <span className="absolute bottom-3 right-3 w-2 h-2 bg-amber-500 rounded-full animate-ping"></span>
                )}
              </div>
              <div className="bg-gold-50/70 border-2 border-gold-200 p-4 rounded-2xl shadow-sm">
                <span className="block text-[10px] font-mono text-onyx-300 uppercase tracking-wider font-bold">Contacted Calls</span>
                <span className="text-2xl font-serif font-black text-onyx-100">{statContacted}</span>
              </div>
              <div className="bg-gold-50/70 border-2 border-gold-200 p-4 rounded-2xl shadow-sm">
                <span className="block text-[10px] font-mono text-onyx-300 uppercase tracking-wider font-bold">Approved Homes</span>
                <span className="text-2xl font-serif font-black text-emerald-600">{statApproved}</span>
              </div>
            </div>

            {/* Filter Toolbar for CRM searches */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-gold-50/50 p-4 rounded-2xl border border-gold-200" id="crm-filter-toolbar">
              
              {/* Search input text */}
              <div className="sm:col-span-6 relative">
                <span className="absolute left-3 top-2.5 text-onyx-300">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search lead name, phone, puppy name, location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border-2 border-gold-200 rounded-xl text-xs text-onyx-100 font-semibold focus:outline-none focus:border-amber-500 shadow-inner"
                />
              </div>

              {/* Status Select filter */}
              <div className="sm:col-span-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gold-200 rounded-xl text-xs text-onyx-100 font-bold focus:outline-none focus:border-amber-500"
                >
                  <option value="All">All Statuses</option>
                  <option value="New">Pending (New)</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Approved">Approved Handoff</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              {/* Breed Select filter */}
              <div className="sm:col-span-3">
                <select
                  value={breedFilter}
                  onChange={(e) => setBreedFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gold-200 rounded-xl text-xs text-onyx-100 font-bold focus:outline-none"
                >
                  <option value="All">All Breeds</option>
                  <option value="Rottweiler">Rottweiler</option>
                  <option value="German Shepherd">German Shepherd</option>
                  <option value="American Bully">American Bully</option>
                  <option value="Labrador Retriever">Labrador Retriever</option>
                </select>
              </div>

            </div>

            {/* Leads Table or list */}
            {filteredInquiries.length === 0 ? (
              <div className="text-center py-20 bg-gold-50/30 border-2 border-dashed border-gold-250 rounded-3xl" id="crm-empty-view">
                <Inbox className="w-12 h-12 text-onyx-300 mx-auto mb-3" />
                <p className="text-onyx-200 font-bold font-serif text-lg">No inquiry entries found</p>
                <p className="text-xs text-onyx-300 font-medium mt-1">Try modifying search term filters, or click «Seed Demo Data» above to test with active client examples.</p>
              </div>
            ) : (
              <div className="space-y-4" id="crm-leads-pile">
                {filteredInquiries.map((inq) => (
                  <div 
                    key={inq.id}
                    className={`bg-white border-2 rounded-[2rem] p-5 sm:p-6 transition-all ${
                      inq.status === 'New' 
                        ? 'border-amber-400 bg-amber-50/10 shadow-sm' 
                        : 'border-gold-200 shadow-xs'
                    }`}
                  >
                    
                    {/* Top Row: Client Name / Target Puppy / Status choice */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      
                      {/* Name / Breed Target */}
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base sm:text-lg font-extrabold text-onyx-100 flex items-center gap-1.5 font-sans">
                            <User className="w-4 h-4 text-onyx-300" /> {inq.clientName}
                          </h4>
                          <span className="text-xs bg-gold-100 font-bold px-2.5 py-0.5 rounded-full text-amber-900 border border-gold-250 font-mono">
                            {inq.clientLocation}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1.5 text-xs text-amber-805 mt-2.5 font-mono font-bold">
                          <span>Apply for Puppy:</span>
                          <strong className="text-amber-800 underline font-serif font-extrabold">{inq.puppyName}</strong>
                          <span className="text-onyx-300 font-medium">({inq.puppyBreed})</span>
                        </div>
                      </div>

                      {/* Status select dropdown */}
                      <div className="flex items-center gap-1.5 self-end sm:self-start">
                        <span className="text-[10px] font-mono text-onyx-300 uppercase font-bold">Lead Progress:</span>
                        <select
                          value={inq.status}
                          onChange={(e) => handleStatusChange(inq.id, e.target.value as InquiryStatus)}
                          className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg focus:outline-none cursor-pointer border-2 ${
                            inq.status === 'New'
                              ? 'bg-amber-100 text-amber-900 border-amber-300'
                              : inq.status === 'Contacted'
                              ? 'bg-sky-100 text-sky-900 border-sky-300'
                              : inq.status === 'Approved'
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                              : 'bg-gold-50 text-onyx-300 border-gold-200'
                          }`}
                        >
                          <option value="New">Pending (New)</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Approved">Approved Home</option>
                          <option value="Archived">Archived</option>
                        </select>
                      </div>

                    </div>

                    {/* Middle Row: Suitability details (Home / Experience / Message) */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-4 pt-4 border-t border-gold-100">
                      
                      {/* Left: Metadata chips */}
                      <div className="md:col-span-4 space-y-2 text-[10px] font-mono text-onyx-300">
                        <div>
                          <span className="text-amber-900 uppercase block font-bold text-[9px] tracking-wide mb-0.5">EXPERIENCE STATUS</span>
                          <span className="text-onyx-100 font-bold font-sans text-xs">{inq.ownerExperience}</span>
                        </div>
                        <div>
                          <span className="text-amber-900 uppercase block font-bold text-[9px] tracking-wide mb-0.5">HOME SETTINGS</span>
                          <span className="text-onyx-100 font-bold font-sans text-xs">{inq.homeEnvironment}</span>
                        </div>
                        <div className="pt-1 select-none text-[9px] text-onyx-300 font-bold">
                          Applied: {new Date(inq.timestamp).toLocaleString()}
                        </div>
                      </div>

                      {/* Right: Message text details */}
                      <div className="md:col-span-8 bg-gold-50/40 p-3.5 rounded-2xl border border-gold-200">
                        <span className="text-[9px] font-mono text-amber-850 block uppercase font-bold tracking-wide mb-1">CLIENT MESSAGE STATEMENT:</span>
                        <p className="text-xs text-onyx-200 font-semibold leading-relaxed font-sans">{inq.message || 'No custom statement provided.'}</p>
                      </div>

                    </div>

                    {/* Call Notes & Outreach toolbox */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-gold-50/50 p-4 rounded-2xl border border-gold-200 shadow-sm">
                      
                      {/* Left: Notes box */}
                      <div className="lg:col-span-8 flex flex-col gap-2">
                        <span className="text-[9px] font-mono text-amber-900 uppercase font-bold">INTERNAL STAFF NOTES / VET CHECKS LOG:</span>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Add phone arrangements, scheduled visits, deposit logging..."
                            value={noteInputs[inq.id] !== undefined ? noteInputs[inq.id] : (inq.adminNotes || '')}
                            onChange={(e) => setNoteInputs({ ...noteInputs, [inq.id]: e.target.value })}
                            className="w-full px-3 py-2 bg-white border border-gold-250 rounded-xl text-xs text-onyx-100 font-semibold focus:outline-none placeholder-onyx-300 focus:border-amber-500"
                          />
                          <button
                            onClick={() => handleSaveNote(inq.id)}
                            className="px-4 bg-gradient-to-r from-gold-400 to-amber-500 text-gold-950 hover:brightness-110 border border-gold-300 rounded-xl text-xs font-bold cursor-pointer transition-all shadow-xs"
                          >
                            Save
                          </button>
                        </div>
                      </div>

                      {/* Right: Lead Hot Outreach dials */}
                      <div className="lg:col-span-4 flex flex-col justify-end gap-1.5 text-xs">
                        <span className="text-[9px] font-mono text-amber-900 uppercase font-bold">QUICK OUTREACH LAUNCHERS:</span>
                        <div className="grid grid-cols-3 gap-1.5">
                          
                          {/* Direct Email Link */}
                          <a
                            href={`mailto:${inq.clientEmail}?subject=Dog Daddy Texas — Your ${inq.puppyName} Application`}
                            className="bg-white border border-gold-300 hover:bg-gold-50 text-onyx-100 font-extrabold hover:text-amber-900 px-2 py-2 text-center rounded-lg flex items-center justify-center gap-1 text-[10px] shadow-xs"
                            title={`Draft email to ${inq.clientEmail}`}
                          >
                            <Mail className="w-3.5 h-3.5 text-onyx-300" /> Email
                          </a>

                          {/* Simulate SMS tool */}
                          <button
                            onClick={() => handleLaunchSmsTemplate(inq)}
                            className="bg-gold-100 border border-gold-300 hover:bg-gold-200 text-gold-950 font-extrabold px-2 py-2 text-center rounded-lg flex items-center justify-center gap-1 text-[10px] cursor-pointer shadow-xs"
                            title="Open SMS assistant draft template"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-amber-600" /> Text SMS
                          </button>

                          {/* Delete Ledger */}
                          <button
                            onClick={() => handleDeleteInquiry(inq.id)}
                            className="bg-rose-50 border border-rose-200 text-rose-800 hover:bg-rose-100 font-bold px-2 py-2 text-center rounded-lg flex items-center justify-center gap-1 text-[10px] cursor-pointer shadow-xs"
                            title="Wipe record"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Wipe
                          </button>

                        </div>
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            )}

            {/* Direct CRM Close */}
            <div className="pt-4 border-t border-gold-200 text-center">
              <button
                onClick={onClose}
                className="px-6 py-2.5 border border-gold-300 hover:bg-gold-50 text-onyx-200 hover:text-amber-900 rounded-xl text-xs font-mono font-bold shadow-sm"
              >
                Exit Control CRM Panel 🐾
              </button>
            </div>

          </div>
        )}

      </div>

      {/* SMS Template simulation dialog overlay */}
      {simulatedSmsClient && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-onyx-50/85 backdrop-blur-md animate-fadeIn" id="sms-simulator-dialog">
          <div className="bg-white border-2 border-gold-300 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl p-6 relative">
            
            <button 
              onClick={() => setSimulatedSmsClient(null)}
              className="absolute top-4 right-4 text-onyx-300 hover:text-amber-800"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 text-amber-800 text-xs font-mono uppercase font-bold tracking-wide mb-3">
              <MessageSquare className="w-4 h-4" /> Outreach SMS Template Builder 💬
            </div>

            <h4 className="font-serif text-lg font-extrabold text-onyx-100 mb-2">
              Sms Message to: <strong className="text-amber-800 font-sans text-base font-bold">{simulatedSmsClient.clientName} (+1 {simulatedSmsClient.clientPhone})</strong>
            </h4>

            <p className="text-xs text-onyx-200 font-semibold leading-relaxed mb-4">
              Review and adjust this template. This is the exact SMS text message we can copy/paste or dispatch to notify this potential owner regarding their <strong>{simulatedSmsClient.puppyName}</strong> appointment.
            </p>

            <div className="bg-gold-50/75 border border-gold-250 p-4 rounded-xl mb-4 relative">
              <span className="absolute -top-2.5 left-4 px-2 py-0.5 text-[8px] font-mono bg-gold-200 text-amber-900 uppercase font-extrabold rounded border border-gold-300 shadow-sm">
                Generated Message Content
              </span>
              <textarea
                value={smsTemplateText}
                onChange={(e) => setSmsTemplateText(e.target.value)}
                rows={5}
                className="w-full bg-transparent border-none focus:outline-none text-xs text-onyx-100 font-semibold resize-none leading-relaxed pt-2"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setSimulatedSmsClient(null)}
                className="px-4 py-2 bg-white text-onyx-300 rounded-xl hover:text-amber-800 hover:bg-gold-50 hover:border-gold-350 border border-gold-300 text-xs font-mono font-bold"
              >
                Cancel Outreach
              </button>
              <button 
                onClick={handleCompleteSmsSimulation}
                className="px-5 py-2 bg-gradient-to-r from-gold-400 via-amber-400 to-amber-500 hover:brightness-110 text-gold-950 font-extrabold text-xs uppercase rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md shadow-gold-500/10"
              >
                <CheckSquare className="w-4 h-4" /> Simulate Dispatch
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
