/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Crown, ShieldCheck, Mail, Menu, X, Key, MapPin, UserCheck } from 'lucide-react';

interface HeaderProps {
  onShowOwnerPortal: () => void;
  isOwnerLogged: boolean;
  onLogout: () => void;
  activeInquiriesCount: number;
}

export default function Header({
  onShowOwnerPortal,
  isOwnerLogged,
  onLogout,
  activeInquiriesCount
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Available Puppies', href: '#catalog' },
    { label: 'Trust & Guarantees', href: '#guarantees' },
    { label: 'FAQs', href: '#faqs' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-onyx-950/80 backdrop-blur-md border-b border-onyx-800" id="app-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="p-2 bg-gradient-to-br from-amber-400 via-gold-300 to-rose-400 rounded-full shadow-md group-hover:scale-105 transition-transform duration-300" id="header-logo-container">
              <Crown className="w-5 h-5 text-white stroke-[2.5]" id="header-crown-icon" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gold-600 via-amber-600 to-rose-500 font-extrabold" id="brand-title">
                DOG DADDY TEXAS
              </span>
              <span className="text-[10px] uppercase tracking-widest text-amber-600 font-mono font-bold flex items-center gap-1" id="brand-location">
                <MapPin className="w-2.5 h-2.5" /> Texas Elite Companions
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1" id="desktop-nav">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-onyx-200 hover:text-amber-600 hover:bg-gold-150/40 transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* User & Owner Controls */}
          <div className="hidden md:flex items-center gap-4" id="header-actions">
            <a
              href="#catalog"
              className="px-4 py-2 bg-gradient-to-r from-gold-400 to-amber-400 hover:from-gold-500 hover:to-amber-500 text-gold-950 rounded-xl text-sm font-bold shadow-sm hover:shadow transition-all duration-300 inline-flex items-center gap-2"
              id="header-cta-btn"
            >
              <ShieldCheck className="w-4 h-4" />
              View Available Puppies
            </a>

            {isOwnerLogged ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={onShowOwnerPortal}
                  className="px-3 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 border border-amber-300 rounded-lg text-xs font-mono font-bold relative flex items-center gap-1.5 transition-all duration-200"
                >
                  <UserCheck className="w-3.5 h-3.5 text-amber-600" />
                  LEADS PORTAL
                  {activeInquiriesCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white font-mono text-[9px] rounded-full flex items-center justify-center animate-beat">
                      {activeInquiriesCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={onLogout}
                  className="px-2 py-2 text-onyx-300 hover:text-red-500 text-xs font-mono hover:bg-red-500/5 rounded-lg transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={onShowOwnerPortal}
                className="px-3 py-2 bg-white border border-onyx-800 hover:bg-gold-50 text-onyx-200 hover:text-amber-700 rounded-lg text-xs font-mono transition-all duration-200 flex items-center gap-1 shadow-sm"
                title="Dog Daddy Owner CRM Login"
              >
                <Key className="w-3 h-3 text-amber-500" />
                Staff CRM
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2" id="mobile-menu-toggle-container">
            {isOwnerLogged && (
              <button
                onClick={onShowOwnerPortal}
                className="p-1 px-2.5 bg-amber-500/10 text-amber-800 border border-amber-300 rounded-lg text-xs font-mono relative font-bold"
              >
                CRM
                {activeInquiriesCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 text-white font-mono text-[8px] rounded-full flex items-center justify-center">
                    {activeInquiriesCount}
                  </span>
                )}
              </button>
            )}
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 hover:bg-gold-100 rounded-xl text-onyx-200 hover:text-amber-600 transition-colors"
              id="mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-onyx-950 border-t border-onyx-900 px-4 py-6 space-y-4 animate-fadeIn" id="mobile-drawer">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-base text-onyx-300 hover:text-white hover:bg-onyx-900 transition-all duration-150"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-onyx-900 flex flex-col gap-3">
            <a
              href="#catalog"
              className="w-full justify-center px-4 py-3 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-600 hover:to-gold-500 text-onyx-950 text-center font-semibold rounded-lg text-sm transition-all duration-300 flex items-center gap-2 shadow-lg shadow-gold-500/10"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
              View Available Puppies
            </a>

            {isOwnerLogged ? (
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    onShowOwnerPortal();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 bg-gold-400/10 hover:bg-gold-400/20 border border-gold-500/20 text-gold-300 rounded-lg text-sm text-center font-mono flex items-center justify-center gap-2"
                >
                  <UserCheck className="w-4 h-4" /> Owner Portal Dashboard
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2 text-red-400 text-xs font-mono"
                >
                  Logout Staff Account
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onShowOwnerPortal();
                  setIsMobileMenuOpen(false);
                }}
                className="px-4 py-3 bg-onyx-950 border border-onyx-800 text-onyx-400 hover:text-gold-400 font-mono text-center rounded-lg text-xs"
              >
                Owner CRM Dashboard Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
