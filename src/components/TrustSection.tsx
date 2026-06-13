/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Snowflake, HeartHandshake, Eye, Award, CheckCircle } from 'lucide-react';

export default function TrustSection() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: '1-Year Health Guarantee 📜',
      description: 'Every puppy comes with a 1-year warranty against genetic health conditions. We raise them with care and prioritize their long-term health and wellness.'
    },
    {
      icon: Eye,
      title: 'Live Video Calls 📹',
      description: 'We are happy to jump on a live video call with you. You can see the puppy, watch them play, and see the environment they are raised in before making any decisions.'
    },
    {
      icon: Snowflake,
      title: 'Early Socialization 🏡',
      description: 'Our puppies are raised on our family ranch in Texas. They get daily play time, run in the grass, interact with children, and get used to normal household noises and busy ranch life.'
    },
    {
      icon: HeartHandshake,
      title: 'Lifetime Support & Advice 🤗',
      description: 'We are always here to help. You can call or text us anytime for advice on puppy training, feeding schedules, vet visits, and adjustment into your home.'
    }
  ];

  return (
    <section id="guarantees" className="py-20 sm:py-24 bg-onyx-950 relative overflow-hidden">
      
      {/* Absolute Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-200/20 blur-[150px] rounded-full pointer-events-none select-none"></div>
      <div className="absolute bottom-5 right-5 w-72 h-72 bg-amber-200/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="trust-section-container">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="trust-header">
          <span className="text-[11px] font-mono font-bold tracking-widest text-amber-900 bg-gold-100 border border-gold-300 px-4 py-2 rounded-full uppercase shadow-sm">
            ☀️ Raised with care in Texas 🐾
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-onyx-100 mt-5 tracking-tight leading-tight">
            Our Care &amp; Health Guarantee
          </h2>
          <p className="text-sm text-onyx-200 font-medium mt-4 leading-relaxed">
            Bringing a puppy into your home is a wonderful milestone. We are committed to raising happy, healthy, and friendly puppies that are well-prepared for life with their new families.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" id="trust-pillars-grid">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx} 
                className="bg-white border-2 border-onyx-800 rounded-[2rem] p-6 sm:p-8 hover:border-gold-350 hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-300 flex flex-col sm:flex-row gap-5 items-start shadow-sm"
              >
                <div className="p-3.5 bg-gold-100 text-gold-800 rounded-2xl border border-gold-300 flex-shrink-0 shadow-sm" id={`trust-icon-box-${idx}`}>
                  <Icon className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-extrabold text-onyx-100 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-onyx-200 font-medium leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Texas Accreditation Banner */}
        <div className="bg-gradient-to-r from-gold-100 via-amber-50 to-white border border-gold-300 rounded-[2.5rem] p-6 sm:p-10 relative overflow-hidden shadow-sm" id="texas-banner">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/[0.05] rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 flex flex-col space-y-4">
              <div className="flex items-center gap-2 text-amber-850 text-xs font-mono font-bold tracking-widest uppercase">
                <Award className="w-5 h-5 text-amber-650" /> Registered Texas Companion Breeders
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-onyx-100 tracking-tight">
                Veterinary Health Examination
              </h3>
              <p className="text-xs sm:text-sm text-onyx-200 font-medium leading-relaxed">
                Before any puppy leaves our ranch, they are given a complete head-to-paw checkup by our local veterinarian. This includes checks for clear eyes, healthy hearts, joints, and ears, as well as being current on their shots and deworming schedule. You will receive a copy of their health certificate when taking them home.
              </p>
            </div>
            
            <div className="lg:col-span-4 flex flex-col space-y-2 bg-white border border-gold-200 p-5 rounded-2xl shadow-sm" id="vet-checks-list">
              <div className="text-xs font-mono font-bold text-amber-805 uppercase tracking-wide border-b border-gold-100 pb-2">
                🌟 What you get with your puppy
              </div>
              <div className="space-y-2 pt-2">
                {[
                  '1-Year Genetic Health Contract',
                  'Registered Microchip and Tag Info',
                  'Official Vaccination and Vet Cards',
                  'Familiar Scent Blanket (Mom & Litter scent)',
                  'Puppy Food Starter Kit'
                ].map((item, id) => (
                  <div key={id} className="flex items-center gap-2 text-xs text-onyx-100 font-bold">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
