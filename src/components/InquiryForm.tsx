/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Puppy, ExperienceLevel, HomeEnvironment, Inquiry } from '../types';
import { PUPPIES_DATA } from '../data/dogs';
import { 
  Mail, 
  Phone, 
  MapPin, 
  User, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle,
  HelpCircle,
  Loader2,
  Crown
} from 'lucide-react';

interface InquiryFormProps {
  selectedPuppy: Puppy | null;
  onInquirySubmitted: (inquiry: Inquiry) => void;
}

export default function InquiryForm({ selectedPuppy, onInquirySubmitted }: InquiryFormProps) {
  const [puppyId, setPuppyId] = useState<string>('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientLocation, setClientLocation] = useState('');
  const [ownerExperience, setOwnerExperience] = useState<ExperienceLevel>('Have Owned Dogs Before');
  const [homeEnvironment, setHomeEnvironment] = useState<HomeEnvironment>('House with Yard');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submittedData, setSubmittedData] = useState<Inquiry | null>(null);

  // Sync state if a puppy is selected from parent Catalog click
  useEffect(() => {
    if (selectedPuppy) {
      setPuppyId(selectedPuppy.id);
      // Smooth scroll to form
      const el = document.getElementById('inquiry-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Default to first available puppy
      const firstAvail = PUPPIES_DATA.find(p => p.status === 'Available');
      if (firstAvail) {
        setPuppyId(firstAvail.id);
      }
    }
  }, [selectedPuppy]);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!clientName.trim()) tempErrors.clientName = 'Your full name is required';
    if (!clientEmail.trim()) {
      tempErrors.clientEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(clientEmail)) {
      tempErrors.clientEmail = 'Please provide a valid email address';
    }
    if (!clientPhone.trim()) {
      tempErrors.clientPhone = 'Phone number is required';
    } else if (clientPhone.replace(/\D/g, '').length < 10) {
      tempErrors.clientPhone = 'Please provide a standard 10-digit phone number';
    }
    if (!clientLocation.trim()) tempErrors.clientLocation = 'City and State are required (e.g., Dallas, TX)';
    if (!puppyId) tempErrors.puppyId = 'Please select a puppy or litter';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate brief secure cloud processing (0.8s) for ultra professional state feel
    setTimeout(() => {
      const selectedDogObj = PUPPIES_DATA.find(p => p.id === puppyId);
      
      const newInquiry: Inquiry = {
        id: `inq-${Date.now()}`,
        puppyId: puppyId,
        puppyName: selectedDogObj ? selectedDogObj.name : 'General Breed Inquiry',
        puppyBreed: selectedDogObj ? selectedDogObj.breed : 'General',
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim(),
        clientPhone: clientPhone.trim(),
        clientLocation: clientLocation.trim(),
        ownerExperience,
        homeEnvironment,
        message: message.trim(),
        timestamp: new Date().toISOString(),
        status: 'New'
      };

      // Add to local storage
      const existingInquiriesRaw = localStorage.getItem('dogdaddy_inquiries');
      const currentArr: Inquiry[] = existingInquiriesRaw ? JSON.parse(existingInquiriesRaw) : [];
      currentArr.unshift(newInquiry);
      localStorage.setItem('dogdaddy_inquiries', JSON.stringify(currentArr));

      // Trigger callback
      onInquirySubmitted(newInquiry);

      setSubmittedData(newInquiry);
      setIsSubmitting(false);
      setShowSuccessModal(true);

      // Reset fields except client identifier to avoid frustrating typos if they apply to another
      setMessage('');
    }, 900);
  };

  const handleCloseSuccess = () => {
    setShowSuccessModal(false);
    setSubmittedData(null);
  };

  // List of available puppies for drop down selection
  const selectablePuppies = PUPPIES_DATA.filter((p) => p.status === 'Available');

  return (
    <section id="inquiry-form-section" className="py-20 sm:py-24 bg-onyx-950 relative">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10" id="form-container">
        
        {/* Banner header inside form layout */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-onyx-100 tracking-tight">
            Puppy Placement Inquiry 🏡
          </h2>
          <p className="text-sm text-onyx-200 font-medium mt-3 max-w-xl mx-auto leading-relaxed">
            To help us find the perfect match for both you and your puppy, please fill out this quick design and home questionnaire. We will review your answers and get back to you directly.
          </p>
        </div>

        {/* Real Form Box */}
        <div className="bg-white border-2 border-onyx-800 rounded-[2.5rem] p-6 sm:p-10 shadow-xl relative overflow-hidden" id="form-card-box">
          
          {/* Subtle gold decoration bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-750"></div>

          <form onSubmit={handleFormSubmit} className="space-y-6" id="real-placement-form">
            
            {/* Form Error Banner */}
            {Object.keys(errors).length > 0 && (
              <div className="p-4 bg-rose-50 border border-rose-300 rounded-xl text-rose-800 text-xs font-mono font-bold" id="form-validation-error-alert">
                ⚠ Please review and correct the marked fields below before submitting your placement request.
              </div>
            )}

            {/* Step 1: Select Puppy */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-amber-850 mb-2">
                1. Select Available Puppy or Litter
              </label>
              <select
                value={puppyId}
                onChange={(e) => setPuppyId(e.target.value)}
                className="w-full px-4 py-3 bg-gold-50/75 border-2 border-gold-200 rounded-xl text-sm focus:border-amber-500 focus:bg-white focus:outline-none transition-colors text-onyx-100 font-semibold"
              >
                <option value="" disabled className="text-onyx-300 font-medium">-- Choose a Puppy --</option>
                {selectablePuppies.map((p) => (
                  <option key={p.id} value={p.id} className="text-onyx-100 font-bold">
                    {p.name} — {p.breed} ({p.gender === 'Male' ? 'Boy' : 'Girl'} • {p.ageReadable})
                  </option>
                ))}
                {selectablePuppies.length === 0 && (
                  <option value="general-inquiry" className="text-onyx-100 font-semibold">General Waiting List — Contact Me For Upcoming Litters</option>
                )}
              </select>
              {errors.puppyId && <p className="text-rose-600 text-[11px] font-mono mt-1 font-bold">{errors.puppyId}</p>}
            </div>

            {/* Step 2: Personal Details */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-amber-850 mb-3">
                2. Your Contact Profile
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Full Name */}
                <div className="relative">
                  <span className="absolute left-3 top-3.5 text-onyx-300">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3.5 bg-gold-50/75 border-2 border-gold-200 rounded-xl text-sm focus:border-amber-500 focus:bg-white focus:outline-none text-onyx-100 font-semibold placeholder-onyx-300 transition-colors"
                  />
                  {errors.clientName && <p className="text-rose-600 text-[10px] font-mono mt-1 font-bold">{errors.clientName}</p>}
                </div>

                {/* Email address */}
                <div className="relative">
                  <span className="absolute left-3 top-3.5 text-onyx-300">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    placeholder="Your Email Address"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3.5 bg-gold-50/75 border-2 border-gold-200 rounded-xl text-sm focus:border-amber-500 focus:bg-white focus:outline-none text-onyx-100 font-semibold placeholder-onyx-300 transition-colors"
                  />
                  {errors.clientEmail && <p className="text-rose-600 text-[10px] font-mono mt-1 font-bold">{errors.clientEmail}</p>}
                </div>

                {/* Phone number */}
                <div className="relative">
                  <span className="absolute left-3 top-3.5 text-onyx-300">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    placeholder="Phone Number (e.g., 214-555-0199)"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3.5 bg-gold-50/75 border-2 border-gold-200 rounded-xl text-sm focus:border-amber-500 focus:bg-white focus:outline-none text-onyx-100 font-semibold placeholder-onyx-300 transition-colors"
                  />
                  {errors.clientPhone && <p className="text-rose-600 text-[10px] font-mono mt-1 font-bold">{errors.clientPhone}</p>}
                </div>

                {/* Location (City, State) */}
                <div className="relative">
                  <span className="absolute left-3 top-3.5 text-onyx-300">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="Your City & State (e.g., Houston, TX)"
                    value={clientLocation}
                    onChange={(e) => setClientLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3.5 bg-gold-50/75 border-2 border-gold-200 rounded-xl text-sm focus:border-amber-500 focus:bg-white focus:outline-none text-onyx-100 font-semibold placeholder-onyx-300 transition-colors"
                  />
                  {errors.clientLocation && <p className="text-rose-600 text-[10px] font-mono mt-1 font-bold">{errors.clientLocation}</p>}
                </div>

              </div>
            </div>

            {/* Step 3: Suitability & Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              
              {/* Dog Experience */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-amber-850 mb-2">
                  3. Experience with Large Breeds
                </label>
                <div className="space-y-2">
                  {[
                    'First-time Owner',
                    'Have Owned Dogs Before',
                    'Experienced Guardian/Trainer'
                  ].map((level) => (
                    <label 
                      key={level} 
                      className={`flex items-center gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                        ownerExperience === level 
                          ? 'bg-gold-100 border-gold-400 text-amber-950 font-bold shadow-sm' 
                          : 'bg-white border-gold-200 text-onyx-200 hover:text-onyx-100 hover:border-gold-350'
                      }`}
                    >
                      <input
                        type="radio"
                        name="ownerExperience"
                        value={level}
                        checked={ownerExperience === level}
                        onChange={() => setOwnerExperience(level as ExperienceLevel)}
                        className="hidden"
                      />
                      <span className={`w-3.5 h-3.5 rounded-full border flex-shrink-0 flex items-center justify-center ${
                        ownerExperience === level ? 'border-amber-600 bg-amber-600' : 'border-gold-300 bg-transparent'
                      }`}>
                        {ownerExperience === level && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </span>
                      <span>{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Home environment */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-amber-850 mb-2">
                  4. Home Environment
                </label>
                <div className="space-y-2">
                  {[
                    'Apartment',
                    'House with Yard',
                    'Acreage / Farm / Ranch'
                  ].map((env) => (
                    <label 
                      key={env} 
                      className={`flex items-center gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                        homeEnvironment === env 
                          ? 'bg-gold-100 border-gold-400 text-amber-950 font-bold shadow-sm' 
                          : 'bg-white border-gold-200 text-onyx-200 hover:text-onyx-100 hover:border-gold-350'
                      }`}
                    >
                      <input
                        type="radio"
                        name="homeEnvironment"
                        value={env}
                        checked={homeEnvironment === env}
                        onChange={() => setHomeEnvironment(env as HomeEnvironment)}
                        className="hidden"
                      />
                      <span className={`w-3.5 h-3.5 rounded-full border flex-shrink-0 flex items-center justify-center ${
                        homeEnvironment === env ? 'border-amber-600 bg-amber-600' : 'border-gold-300 bg-transparent'
                      }`}>
                        {homeEnvironment === env && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </span>
                      <span>{env}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>

            {/* Step 5: Message */}
            <div className="pt-2">
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-amber-850 mb-2">
                5. Tell Us About Your Household & Intentions
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3.5 text-onyx-300">
                  <MessageSquare className="w-4 h-4" />
                </span>
                <textarea
                  rows={4}
                  placeholder="Share details about your work schedule, active hours, presence of children or other pets, and any specific goals you have with the pup (e.g., therapy, professional obedience, guardian watch, companion)."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gold-50/75 border-2 border-gold-200 rounded-xl text-sm focus:border-amber-500 focus:bg-white focus:outline-none text-onyx-100 font-semibold placeholder-onyx-300 transition-colors resize-none mb-1"
                />
              </div>
            </div>

            {/* Direct Disclaimer of Trust */}
            <div className="flex items-start gap-3 p-4 bg-gold-50 border border-gold-250 rounded-2xl text-xs leading-relaxed text-onyx-200 font-medium">
              <ShieldCheck className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
              <p>
                <strong>Notice:</strong> Your information is stored privately and is only used to help match you with a puppy. We raise our puppies ethically in Texas, and they go home fully vaccinated. No online payments are required on our website.
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-gold-400 via-amber-400 to-amber-500 hover:brightness-110 active:scale-[0.99] text-gold-950 font-extrabold rounded-xl transition-all shadow-xl shadow-gold-500/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting your inquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Puppy Inquiry 🐾</span>
                  </>
                )}
              </button>
            </div>

          </form>

        </div>

      </div>

      {/* Success Modal */}
      {showSuccessModal && submittedData && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-onyx-50/80 backdrop-blur-md animate-fadeIn" id="success-inquiry-modal">
          <div className="relative bg-white border-2 border-gold-300 w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl p-6 sm:p-10 text-center flex flex-col items-center">
            
            {/* Crown Seal circle */}
            <div className="w-16 h-16 bg-gradient-to-br from-gold-400 via-gold-500 to-amber-500 rounded-full flex items-center justify-center shadow-lg shadow-gold-500/30 mb-6">
              <Crown className="w-8 h-8 text-gold-950 stroke-[2.5]" />
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-onyx-100 tracking-tight">
              Inquiry Submitted!
            </h3>
            
            <p className="text-xs font-mono uppercase tracking-widest text-amber-800 font-extrabold mt-2">
              INQUIRY ID: {submittedData.id}
            </p>

            <p className="text-sm text-onyx-200 font-semibold mt-4 leading-relaxed px-2">
              Thank you, <strong>{submittedData.clientName}</strong>! Your inquiry for <strong>{submittedData.puppyName}</strong> has been received.
            </p>

            {/* What to expect box */}
            <div className="w-full bg-gold-50/50 border border-gold-200 rounded-2xl p-5 my-6 text-left space-y-3 shadow-inner">
              <h4 className="text-xs font-mono uppercase text-amber-900 font-extrabold tracking-wider pb-1.5 border-b border-gold-200">
                ⭐ What happens next?
              </h4>
              <div className="space-y-2.5 text-xs text-onyx-200 font-medium">
                <p className="flex items-start gap-2">
                  <span className="text-amber-800 font-extrabold select-none">[1]</span>
                  <span><strong>Reviewing your inquiry:</strong> We will review your response to ensure a great puppy-home match.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-amber-800 font-extrabold select-none">[2]</span>
                  <span><strong>Phone or Text Contact:</strong> We will reach out to you at <strong>{submittedData.clientPhone}</strong> within 24 hours.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-amber-800 font-extrabold select-none">[3]</span>
                  <span><strong>Meet the Puppy:</strong> We can arrange an in-person visit or a live video call so you can meet the puppy and ask any questions!</span>
                </p>
              </div>
            </div>

            <button
              onClick={handleCloseSuccess}
              className="px-8 py-3.5 bg-gradient-to-r from-gold-400 to-amber-500 text-gold-950 font-extrabold text-sm tracking-wider rounded-xl cursor-pointer hover:brightness-110 shadow-lg shadow-gold-500/10 w-full"
            >
              Back to Showroom 🐾
            </button>

          </div>
        </div>
      )}

    </section>
  );
}
