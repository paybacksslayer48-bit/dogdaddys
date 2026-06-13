/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FAQS } from '../data/dogs';
import { HelpCircle, ChevronDown, ChevronUp, Clock, Info } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faqs" className="py-20 sm:py-24 bg-onyx-900/30 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-onyx-950 to-transparent"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10" id="faqs-container">
        
        {/* Header Title */}
        <div className="text-center mb-16">
          <span className="text-[11px] font-mono font-bold tracking-widest text-amber-900 bg-gold-100 border border-gold-300 px-4 py-2 rounded-full uppercase shadow-sm">
            ☀️ FAQ & Answers 🐾
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-onyx-100 mt-5 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-onyx-200 font-medium mt-3 max-w-xl mx-auto leading-relaxed">
            Here are answers to some of the most common questions we get from prospective owners.
          </p>
        </div>

        {/* FAQs list accordion */}
        <div className="space-y-4" id="faqs-accordion-list">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={`bg-white border-2 rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? 'border-gold-400 shadow-md shadow-gold-500/5' : 'border-onyx-800'
                }`}
              >
                {/* Accordion header click handler */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <span className="text-amber-800 bg-gold-100 p-2 rounded-xl border border-gold-300 flex-shrink-0 shadow-sm">
                      <HelpCircle className="w-4 h-4" />
                    </span>
                    <span className="font-serif text-base sm:text-lg font-extrabold text-onyx-100">
                      {faq.question}
                    </span>
                  </div>
                  <span className="text-onyx-400">
                    {isOpen ? <ChevronUp className="w-5 h-5 text-amber-600" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {/* Accordion content wrapper */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-onyx-800 animate-slideDown">
                    <p className="text-xs sm:text-sm text-onyx-200 font-medium leading-relaxed font-sans">
                      {faq.answer}
                    </p>
                    <div className="flex items-center gap-2 mt-4 text-[10px] font-mono text-onyx-300 bg-gold-50/70 p-3 rounded-xl border border-gold-200">
                      <Info className="w-4 h-4 text-amber-500" />
                      <span>Category: <strong className="text-amber-850 uppercase">{faq.category}</strong> • If you have more questions, send us a inquiry above!</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Call to TikTok & Socials */}
        <div className="mt-14 p-6 bg-white border border-onyx-800 rounded-3xl text-center shadow-sm animate-pulse" id="socials-trust-banner">
          <p className="text-xs sm:text-sm text-onyx-200 font-bold font-sans">
            Want to see live videos of our current litters playing? Check out Dog Daddy’s official account on TikTok: 
            <a 
              href="https://www.tiktok.com/@dogdaddys" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-amber-600 hover:text-amber-700 font-extrabold hover:underline ml-1 inline-flex items-center gap-0.5"
            >
              @dogdaddys 🐾
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
