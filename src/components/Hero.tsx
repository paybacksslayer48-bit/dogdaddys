/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, HeartPulse, Truck, MapPin, Sparkles, Crown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center pt-12 pb-16 lg:pt-20 lg:pb-24 bg-gradient-to-b from-amber-100/60 via-onyx-950 to-onyx-950">
      
      {/* Decorative Floating Playful Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[350px] opacity-[0.08] select-none pointer-events-none" id="hero-background-grid">
        <div className="w-full h-full bg-[linear-gradient(to_right,#e879f9_1px,transparent_1px),linear-gradient(to_bottom,#fbbf24_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>
      
      {/* Vibrant Warm Joyous Blur Bulbs */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-amber-400/30 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-rose-300/30 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute top-10 left-1/3 w-60 h-60 bg-sky-200/30 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full" id="hero-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Main Copy */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left">
            
            {/* Texas Badge with a Smile */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 self-center lg:self-start bg-gold-100 border border-gold-300 text-gold-800 rounded-full text-xs font-mono tracking-wider font-bold uppercase shadow-sm"
              id="hero-texas-badge"
            >
              <Sparkles className="w-4 h-4 text-gold-500 animate-spin" />
              <span>☀️ Texas Ranch • Family Raised Puppies 🐾</span>
            </motion.div>
 
            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-onyx-100 leading-[1.1]"
              id="hero-title"
            >
              Healthy, happy <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 via-amber-500 to-rose-500 drop-shadow-sm font-extrabold">puppies raised with love</span>.<br />
              Find your next <span className="font-sans italic font-normal text-gold-600">family companion</span>.
            </motion.h1>
 
            {/* Paragraph Description */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-base sm:text-lg text-onyx-200 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
              id="hero-description"
            >
              We are a family-owned puppy ranch in Texas. We raise lovable Labradors, loyal German Shepherds, protective Rottweilers, and friendly American Bullies. All of our puppies are healthy, active, well-socialized, and ready to become part of your household.
            </motion.p>
 
            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2"
              id="hero-btn-container"
            >
              <a
                href="#catalog"
                className="px-8 py-4 bg-gradient-to-r from-gold-400 via-amber-400 to-amber-500 hover:from-gold-500 hover:to-amber-600 text-gold-950 font-bold rounded-2xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/45 transition-all duration-300 flex items-center justify-center gap-2 group transform active:scale-95"
              >
                <span>Available Puppies 🐶</span>
                <HeartPulse className="w-5 h-5 group-hover:scale-125 transition-transform text-gold-950" />
              </a>
              <a
                href="#guarantees"
                className="px-8 py-4 bg-white hover:bg-gold-50 border border-onyx-800 text-onyx-150 font-semibold rounded-2xl text-center shadow-sm transition-all duration-200"
              >
                Our Health Guarantee ❤️
              </a>
            </motion.div>
 
            {/* Trust Metrics Line */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="grid grid-cols-3 gap-6 sm:gap-8 pt-6 border-t border-onyx-800 max-w-lg mx-auto lg:mx-0 text-center lg:text-left"
              id="hero-metrics"
            >
              <div>
                <dt className="text-2xl sm:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-600">100%</dt>
                <dd className="text-xs text-onyx-300 font-mono uppercase mt-1 tracking-wider font-bold">Health Warranty</dd>
              </div>
              <div>
                <dt className="text-2xl sm:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-600">Home</dt>
                <dd className="text-xs text-onyx-300 font-mono uppercase mt-1 tracking-wider font-bold">Well Socialized</dd>
              </div>
              <div>
                <dt className="text-2xl sm:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-600">Local</dt>
                <dd className="text-xs text-onyx-300 font-mono uppercase mt-1 tracking-wider font-bold">Delivery &amp; Pickup</dd>
              </div>
            </motion.div>
 
          </div>
 
          {/* Hero Collage Graphic */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end" id="hero-graphic-col">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative w-full max-w-[420px] aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-gold-300 shadow-xl p-3 bg-white/80 backdrop-blur-3xl group"
              id="hero-main-card"
            >
              {/* Inner Decorative Borders */}
              <div className="absolute inset-0 border border-gold-100 rounded-[2.5rem] pointer-events-none m-3"></div>
              
              {/* Main Background Image - Rottweiler or Bully image */}
              <div className="relative w-full h-full rounded-[1.8rem] overflow-hidden bg-gold-50">
                <img 
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600" 
                  alt="Elite Rottweiler Puppies Raised in Texas" 
                  className="w-full h-full object-cover brightness-[0.95] group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
 
                {/* Bottom Overlay Info Card - Light Theme High Contrast */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white/95 to-transparent">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="flex items-center gap-1.5 text-gold-600 mb-1">
                        <Award className="w-4 h-4" />
                        <span className="text-xs font-mono tracking-widest font-bold uppercase">Our Puppies 🐶</span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-onyx-50 leading-none">Raised in a Loving Home</h3>
                      <p className="text-xs text-onyx-200 mt-1.5 font-sans">Healthy, active puppies raised with children and other animals.</p>
                    </div>
                  </div>
                  
                  {/* Miniature trust tags */}
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-onyx-800">
                    <span className="text-[10px] bg-gold-100 border border-gold-200 px-2.5 py-1 rounded-full font-mono text-gold-800 font-bold">AKC Registered</span>
                    <span className="text-[10px] bg-rose-50 border border-rose-150 px-2.5 py-1 rounded-full font-mono text-rose-700 font-bold">Texas Homestead</span>
                  </div>
                </div>
 
                {/* Crown overlay badge */}
                <div className="absolute top-4 right-4 p-2 bg-gradient-to-r from-gold-400 to-amber-400 text-gold-950 rounded-full shadow-lg">
                  <Crown className="w-5 h-5 stroke-[2]" />
                </div>
              </div>
            </motion.div>
          </div>
 
        </div>
      </div>
    </section>
  );
}
