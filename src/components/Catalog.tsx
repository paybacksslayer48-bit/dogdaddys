/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Puppy, PuppyStatus } from '../types';
import { PUPPIES_DATA } from '../data/dogs';
import { 
  Heart, 
  Sparkles, 
  Venus, 
  Mars, 
  Activity, 
  ShieldCheck, 
  ArrowRight, 
  Users, 
  Calendar,
  X,
  MapPin,
  CheckCircle2,
  Info
} from 'lucide-react';

interface CatalogProps {
  onSelectPuppy: (puppy: Puppy) => void;
}

export default function Catalog({ onSelectPuppy }: CatalogProps) {
  const [selectedBreed, setSelectedBreed] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [activePuppyDetails, setActivePuppyDetails] = useState<Puppy | null>(null);

  // Available unique breeds
  const breedsList = ['All', 'Rottweiler', 'German Shepherd', 'American Bully', 'Labrador Retriever'];

  // Filter computation
  const filteredPuppies = PUPPIES_DATA.filter((puppy) => {
    const matchesBreed = selectedBreed === 'All' || puppy.breed === selectedBreed;
    const matchesStatus = 
      selectedStatus === 'All' || 
      (selectedStatus === 'Available' && puppy.status === 'Available') || 
      (selectedStatus === 'Reserved' && puppy.status === 'Reserved');
    return matchesBreed && matchesStatus;
  });

  const handleInquireBtn = (puppy: Puppy) => {
    setActivePuppyDetails(null); // Close modal if open
    onSelectPuppy(puppy); // Trigger parent scroll/select event
  };

  return (
    <section id="catalog" className="py-20 sm:py-24 bg-onyx-900/60 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-onyx-950 via-white/50 to-onyx-950"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="catalog-container">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="catalog-header">
          <span className="text-[11px] font-mono font-bold tracking-widest text-amber-800 uppercase bg-gold-100 px-4 py-2 border border-gold-350 rounded-full shadow-sm">
            ☀️ Our Sunny Texas Showroom 🐾
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-onyx-100 mt-5 tracking-tight">
            Meet the Available Puppies
          </h2>
          <p className="text-base text-onyx-200 mt-4 leading-relaxed font-medium">
            Every puppy is hand-raised, veterinary pre-screened with extreme care, and nurtured under Texas sunshine. Tap any puppy to inspect lineage pedigree, health checkups, and characteristics.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white/95 p-4 border border-onyx-800 rounded-3xl mb-10 shadow-sm" id="catalog-filter-bar">
          
          {/* Breed Chips */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto" id="breed-chips-container">
            {breedsList.map((breed) => (
              <button
                key={breed}
                onClick={() => setSelectedBreed(breed)}
                className={`px-4 py-2 text-xs font-mono font-bold rounded-2xl border transition-all duration-200 ${
                  selectedBreed === breed
                    ? 'bg-gradient-to-r from-gold-400 via-amber-400 to-amber-500 text-gold-950 border-gold-400 shadow-md shadow-gold-500/20'
                    : 'bg-onyx-900 text-onyx-300 border-onyx-800 hover:text-amber-800 hover:border-gold-300'
                }`}
              >
                {breed === 'All' ? 'All Breeds 🐾' : breed}
              </button>
            ))}
          </div>

          {/* Status Filter Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end" id="status-chips-container">
            <span className="text-xs text-onyx-400 font-mono font-bold">Status:</span>
            <button
              onClick={() => setSelectedStatus('All')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                selectedStatus === 'All'
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'text-onyx-300 border-transparent hover:text-amber-700'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedStatus('Available')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                selectedStatus === 'Available'
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : 'text-onyx-300 border-transparent hover:text-emerald-700'
              }`}
            >
              Available
            </button>
            <button
              onClick={() => setSelectedStatus('Reserved')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                selectedStatus === 'Reserved'
                  ? 'bg-amber-100 text-amber-800 border-amber-350'
                  : 'text-onyx-300 border-transparent hover:text-amber-700'
              }`}
            >
              Reserved
            </button>
          </div>

        </div>

        {/* Puppies Grid */}
        {filteredPuppies.length === 0 ? (
          <div className="text-center py-16 bg-white border border-dashed border-onyx-700 rounded-3xl shadow-sm" id="empty-results">
            <Info className="w-12 h-12 text-gold-500/35 mx-auto mb-4" />
            <p className="text-onyx-100 font-serif text-lg font-bold">No puppies match your criteria</p>
            <p className="text-onyx-300 text-sm mt-1 max-w-md mx-auto">Try selecting another breed or looking for Reserved statuses to see previous examples of breeding standards.</p>
            <button 
              onClick={() => { setSelectedBreed('All'); setSelectedStatus('All'); }}
              className="mt-4 px-4 py-2 bg-gold-100 border border-gold-300 text-gold-800 text-xs font-mono font-bold rounded-xl hover:bg-gold-200"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="puppies-grid">
            {filteredPuppies.map((puppy) => (
              <div 
                key={puppy.id}
                className="bg-white border border-onyx-800 hover:border-gold-400 rounded-[2rem] overflow-hidden group flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/10 hover:-translate-y-1"
                id={`puppy-card-${puppy.id}`}
              >
                
                {/* Puppy Image container */}
                <div className="relative w-full aspect-[4/3] bg-gold-50 overflow-hidden">
                  <img 
                    src={puppy.image} 
                    alt={puppy.name} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4 z-10 flex gap-2">
                    <span className={`px-3 py-1 font-mono text-[10px] font-bold uppercase rounded-full shadow-lg ${
                      puppy.status === 'Available'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-amber-100 text-amber-850 border border-amber-300'
                    }`}>
                      {puppy.status}
                    </span>
                    <span className="px-3 py-1 font-mono text-[10px] font-bold uppercase bg-white/95 text-gold-800 border border-gold-300 rounded-full shadow-lg">
                      {puppy.breed}
                    </span>
                  </div>

                  {/* Gentle Gradient Layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                  
                  {/* Quick Info Box */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-2xl font-bold bg-clip-text text-white">
                        {puppy.name}
                      </span>
                      {puppy.gender === 'Male' ? (
                        <Mars className="w-4 h-4 text-sky-300 stroke-[3]" />
                      ) : (
                        <Venus className="w-4 h-4 text-rose-300 stroke-[3]" />
                      )}
                    </div>
                    <span className="text-xs bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20 font-mono text-gold-200">
                      {puppy.ageReadable}
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex flex-col flex-grow">
                  
                  <p className="text-sm text-onyx-200 line-clamp-3 leading-relaxed mb-4 flex-grow">
                    {puppy.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2 mb-6" id="puppy-feature-bullets">
                    {puppy.characteristics.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-onyx-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Quick details strip */}
                  <div className="grid grid-cols-2 gap-2 border-t border-onyx-800 pt-4 mb-4 text-[11px] font-mono text-onyx-300">
                    <div>
                      <span className="block text-[9px] text-onyx-500 uppercase font-bold">COAT COLOR</span>
                      <span className="text-onyx-100 truncate block font-sans font-semibold">{puppy.color}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-onyx-500 uppercase font-bold">EST. ADULT WEIGHT</span>
                      <span className="text-onyx-100 truncate block font-sans font-semibold">{puppy.weightEst}</span>
                    </div>
                  </div>

                  {/* Button Action Block */}
                  <div className="grid grid-cols-12 gap-2 mt-auto" id="puppy-action-grid">
                    <button 
                      onClick={() => setActivePuppyDetails(puppy)}
                      className="col-span-4 px-2 py-3 bg-white border border-onyx-800 hover:border-gold-400 hover:bg-gold-50 rounded-xl text-xs font-mono font-bold text-onyx-200 hover:text-amber-800 transition-all flex items-center justify-center gap-1 shadow-sm"
                      title="View full credentials and parents information"
                    >
                      Lineage
                    </button>
                    <button 
                      onClick={() => handleInquireBtn(puppy)}
                      className={`col-span-8 py-3 rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center gap-2 ${
                        puppy.status === 'Available'
                          ? 'bg-gradient-to-r from-gold-400 via-amber-400 to-amber-500 text-gold-950 hover:from-gold-500 hover:to-amber-600 active:scale-95 shadow-md shadow-gold-500/10'
                          : 'bg-onyx-900 border border-onyx-800 text-onyx-400 cursor-not-allowed'
                      }`}
                      disabled={puppy.status !== 'Available'}
                    >
                      {puppy.status === 'Available' ? (
                        <>
                          <span>Apply to Adopt 🐾</span>
                          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                        </>
                      ) : (
                        <span>Reserved & Adopted</span>
                      )}
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Expanded Pedigree & Health Credentials Modal */}
      {activePuppyDetails && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-onyx-50/70 backdrop-blur-md animate-fadeIn" id="puppy-pedigree-modal">
          <div className="relative bg-white border-2 border-gold-300 w-full max-w-3xl rounded-[2.5rem] overflow-hidden shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Exit */}
            <button 
              onClick={() => setActivePuppyDetails(null)}
              className="absolute top-4 right-4 p-2 bg-gold-100 hover:bg-gold-200 text-onyx-200 hover:text-amber-800 rounded-full transition-all border border-gold-300"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Body Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
              
              {/* Profile card left column */}
              <div className="md:col-span-5 flex flex-col space-y-4">
                <div className="aspect-square w-full rounded-[2rem] overflow-hidden border border-onyx-800 bg-gold-50">
                  <img 
                    src={activePuppyDetails.image} 
                    alt={activePuppyDetails.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div>
                  <h3 className="font-serif text-2xl font-bold text-onyx-50 flex items-center gap-2">
                    {activePuppyDetails.name}
                    {activePuppyDetails.gender === 'Male' ? (
                      <Mars className="w-4 h-4 text-sky-600 stroke-[3.5]" />
                    ) : (
                      <Venus className="w-4 h-4 text-rose-500 stroke-[3.5]" />
                    )}
                  </h3>
                  <div className="flex gap-2 flex-wrap mt-2">
                    <span className="text-[10px] font-mono px-3 py-1 bg-gold-100 border border-gold-350 text-gold-800 rounded-full font-bold uppercase shadow-sm">
                      {activePuppyDetails.breed}
                    </span>
                    <span className="text-[10px] font-mono px-3 py-1 bg-onyx-900 border border-onyx-800 text-onyx-200 rounded-full font-bold uppercase">
                      {activePuppyDetails.ageReadable}
                    </span>
                  </div>
                </div>

                {/* Color and details list */}
                <div className="bg-onyx-900 border border-onyx-800 rounded-2xl p-4 text-xs font-mono space-y-2.5">
                  <div className="flex justify-between border-b border-onyx-800 pb-2">
                    <span className="text-onyx-300 font-bold">Gender:</span>
                    <span className="text-onyx-105 font-bold font-sans">{activePuppyDetails.gender}</span>
                  </div>
                  <div className="flex justify-between border-b border-onyx-800 pb-2">
                    <span className="text-onyx-300 font-bold">Coat Color:</span>
                    <span className="text-onyx-105 font-bold font-sans">{activePuppyDetails.color}</span>
                  </div>
                  <div className="flex justify-between border-b border-onyx-800 pb-2">
                    <span className="text-onyx-300 font-bold">Est. Adult Weight:</span>
                    <span className="text-onyx-105 font-bold font-sans">{activePuppyDetails.weightEst}</span>
                  </div>
                  <div className="flex justify-between transition-all pt-1">
                    <span className="text-onyx-300 font-bold">Birth Date:</span>
                    <span className="text-onyx-105 font-bold font-sans">{activePuppyDetails.birthDate}</span>
                  </div>
                </div>
              </div>

              {/* Pedigree lineages right column */}
              <div className="md:col-span-7 flex flex-col space-y-6">
                
                {/* Description */}
                <div>
                  <h4 className="font-serif text-lg font-bold text-amber-800 flex items-center gap-1.5 pb-1 border-b border-onyx-800">
                    <Sparkles className="w-5 h-5 text-amber-500 animate-bounce" /> Puppy Overview
                  </h4>
                  <p className="text-xs text-onyx-200 mt-2.5 leading-relaxed font-semibold">
                    {activePuppyDetails.description}
                  </p>
                </div>

                {/* Health Credentials */}
                <div>
                  <h4 className="font-serif text-base font-bold text-onyx-100 flex items-center gap-1.5 pb-1 border-b border-onyx-800">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" /> Veterinary Clearance Records
                  </h4>
                  <ul className="space-y-1.5 mt-2.5">
                    {activePuppyDetails.healthRecords.map((item, idx) => (
                      <li key={idx} className="text-xs text-onyx-205 font-semibold flex items-start gap-2 leading-tight">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bloodline Parent Pedigree */}
                <div>
                  <h4 className="font-serif text-base font-bold text-onyx-100 flex items-center gap-1.5 pb-1 border-b border-onyx-800">
                    <Users className="w-5 h-5 text-amber-500" /> Parental Bloodline Pedigree
                  </h4>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    {activePuppyDetails.parents.map((p, idx) => (
                      <div key={idx} className="bg-onyx-900 border border-onyx-800 p-3.5 rounded-2xl flex flex-col justify-between">
                        <div>
                          <span className={`text-[9px] font-mono px-2 py-0.5 rounded-lg font-bold uppercase ${
                            p.role === 'Sire' ? 'bg-sky-100 text-sky-800' : 'bg-rose-100 text-rose-800'
                          }`}>
                            {p.role} (Parent)
                          </span>
                          <h5 className="font-sans text-xs font-extrabold text-onyx-100 mt-2 truncate">{p.name}</h5>
                          <p className="text-[10px] text-onyx-300 font-semibold leading-snug mt-1">{p.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Final Booking Call-to-Action */}
                <div className="pt-4 border-t border-onyx-800 flex justify-end gap-3">
                  <button 
                    onClick={() => setActivePuppyDetails(null)}
                    className="px-4 py-2 border border-onyx-800 hover:bg-gold-50 rounded-xl text-xs font-mono font-bold text-onyx-300"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => handleInquireBtn(activePuppyDetails)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold font-sans flex items-center gap-2 ${
                      activePuppyDetails.status === 'Available'
                        ? 'bg-gradient-to-r from-gold-400 via-amber-400 to-amber-500 text-gold-950 hover:brightness-110 shadow-md shadow-gold-500/20'
                        : 'bg-onyx-900 text-onyx-500 pointer-events-none border border-onyx-800'
                    }`}
                    disabled={activePuppyDetails.status !== 'Available'}
                  >
                    {activePuppyDetails.status === 'Available' ? (
                      <>
                        <span>Submit Application 🐾</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <span>Unavailable</span>
                    )}
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
