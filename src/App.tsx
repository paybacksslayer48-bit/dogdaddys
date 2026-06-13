/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import TrustSection from './components/TrustSection';
import FAQSection from './components/FAQSection';
import InquiryForm from './components/InquiryForm';
import OwnerPortal from './components/OwnerPortal';
import { Puppy, Inquiry } from './types';
import { 
  Crown, 
  MapPin, 
  PhoneCall, 
  Clock, 
  ShieldCheck, 
  Smartphone,
  ChevronUp
} from 'lucide-react';

export default function App() {
  const [isOwnerPortalOpen, setIsOwnerPortalOpen] = useState(false);
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(false);
  const [selectedPuppy, setSelectedPuppy] = useState<Puppy | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load inquiries from localStorage on mount
  useEffect(() => {
    const loadedRaw = localStorage.getItem('dogdaddy_inquiries');
    if (loadedRaw) {
      try {
        setInquiries(JSON.parse(loadedRaw));
      } catch (err) {
        console.error('Error parsing local inquiries list:', err);
      }
    }
  }, []);

  // Monitor scroll for ScrollToTop button showing
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePuppySelection = (puppy: Puppy) => {
    setSelectedPuppy(puppy);
  };

  const handleInquirySubmitted = (newInquiry: Inquiry) => {
    // Add to state immediately
    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
  };

  const activeNewInquiriesCount = inquiries.filter(i => i.status === 'New').length;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-onyx-950 flex flex-col selection:bg-gold-400 selection:text-onyx-950" id="main-application-frame">
      
      {/* Upper info ribbon */}
      <div className="bg-gradient-to-r from-gold-100 via-white to-gold-100 py-2.5 border-b border-gold-200 text-center text-[10px] sm:text-xs text-amber-950 font-mono font-bold flex flex-wrap justify-center gap-4 px-4" id="utility-ribbon">
        <span className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-amber-600" /> Houston & Dallas, Texas 🐾
        </span>
        <span className="hidden sm:inline text-gold-205">|</span>
        <span className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-amber-600" /> Staff hours: Mon - Sat (9 AM - 6 PM CST)
        </span>
      </div>

      {/* Main header block */}
      <Header 
        onShowOwnerPortal={() => setIsOwnerPortalOpen(true)}
        isOwnerLogged={isOwnerLoggedIn}
        onLogout={() => {
          setIsOwnerLoggedIn(false);
          localStorage.removeItem('dogdaddy_admin_auth'); // Clean quick sessions
        }}
        activeInquiriesCount={activeNewInquiriesCount}
      />

      <main className="flex-grow" id="viewport-canvas">
        {/* Banner/Hero */}
        <Hero />

        {/* Available Litter listings */}
        <Catalog onSelectPuppy={handlePuppySelection} />

        {/* Why Choose us section */}
        <TrustSection />

        {/* Adoption placement Questionnaire form */}
        <InquiryForm 
          selectedPuppy={selectedPuppy} 
          onInquirySubmitted={handleInquirySubmitted} 
        />

        {/* Dynamic Accordion FAQs */}
        <FAQSection />
      </main>

      {/* Trust Badge Footer */}
      <footer className="bg-[#fffcf9] border-t-2 border-gold-200 pb-12 pt-16 relative overflow-hidden" id="app-footer">
        
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-400/[0.04] rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
            
            {/* Column 1: Brand Info */}
            <div className="col-span-1 md:col-span-4 flex flex-col space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-gradient-to-br from-gold-400 to-amber-500 rounded-xl shadow-sm">
                  <Crown className="w-5 h-5 text-gold-950" />
                </div>
                <span className="font-serif text-lg tracking-wider font-extrabold text-onyx-100 uppercase">
                  DOG DADDY TEXAS
                </span>
              </div>
              <p className="text-xs text-onyx-200 font-medium leading-relaxed max-w-sm">
                We raise happy, healthy Rottweilers, German Shepherds, American Bullies, and English Labradors in Texas. Our main goal is helping sweet puppies find loving houses and active families.
              </p>
              
              <div className="flex gap-1.5">
                <span className="text-[10px] bg-gold-100 border border-gold-300 px-3 py-1.5 rounded-lg text-amber-900 font-mono font-bold shadow-sm">
                  ★ HOUSTON, TX
                </span>
                <span className="text-[10px] bg-gold-100 border border-gold-300 px-3 py-1.5 rounded-lg text-amber-900 font-mono font-bold shadow-sm">
                  ★ DALLAS, TX
                </span>
              </div>
            </div>

            {/* Column 2: Legal Agreements & Security */}
            <div className="col-span-1 md:col-span-4">
              <h4 className="text-xs font-mono font-bold text-amber-850 uppercase tracking-widest mb-4">
                Health Guarantee & Care
              </h4>
              <ul className="space-y-2.5 text-xs text-onyx-200 font-medium">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>1-Year Genetic Health Warranty</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>Full Veterinary Checkup and Health Logs</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>Vaccinated and microchipped before release</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Contacts Support */}
            <div className="col-span-1 md:col-span-4">
              <h4 className="text-xs font-mono font-bold text-amber-850 uppercase tracking-widest mb-4">
                Questions? Call Us
              </h4>
              <div className="space-y-3 text-xs text-onyx-200 font-medium">
                <p>Have questions about puppy availability, visiting us, or scheduling? We are happy to help you over the phone.</p>
                <div className="p-4 bg-gold-50/70 border border-gold-200 rounded-2xl space-y-2 font-mono text-[11px] shadow-sm">
                  <p className="flex items-center gap-2 text-onyx-100 font-bold">
                    <Smartphone className="w-4 h-4 text-amber-700" />
                    <span>Call or Text: +1 (214) 555-0199</span>
                  </p>
                  <p className="flex items-center gap-2 text-onyx-100 font-bold">
                    <Smartphone className="w-4 h-4 text-amber-700" />
                    <span>Texas Local Delivery & Pickup Available</span>
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Copyright line and owner login trigger */}
          <div className="border-t border-gold-250 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-onyx-300 font-semibold">
            <p>
              © 2026 Dog Daddy Texas. All Rights Reserved.
            </p>
            <div className="flex gap-4">
              <a href="#catalog" className="hover:text-amber-800 transition-colors">Showroom Catalog</a>
              <span>•</span>
              <button 
                onClick={() => setIsOwnerPortalOpen(true)}
                className="hover:text-amber-800 transition-colors cursor-pointer font-mono text-[10px]"
              >
                Owner CRM Dashboard
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Scroll to Top tool */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-gradient-to-r from-gold-500 to-gold-400 hover:brightness-110 text-onyx-950 rounded-full shadow-lg cursor-pointer transition-all hover:-translate-y-1 z-30"
          title="Scroll Back To Showroom"
        >
          <ChevronUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}

      {/* Password-protected CRM leads tracker */}
      <OwnerPortal 
        isOpen={isOwnerPortalOpen}
        onClose={() => setIsOwnerPortalOpen(false)}
        onLoginStatusChange={(isLoggedIn) => setIsOwnerLoggedIn(isLoggedIn)}
        isLoggedIn={isOwnerLoggedIn}
        inquiries={inquiries}
        setInquiries={setInquiries}
      />

    </div>
  );
}
