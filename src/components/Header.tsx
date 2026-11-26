import React, { useState } from 'react';
import PlaygolfLogo from './PlaygolfLogo';
import { Menu, X, Calendar, Sparkles, Printer, ChevronDown } from 'lucide-react';

export type SiteTab = 
  | 'home' 
  | 'driving-range' 
  | 'majors-course' 
  | 'putt-crazy' 
  | 'interactive-darts'
  | 'kitchen-bar' 
  | 'kids-parties' 
  | 'events';

interface HeaderProps {
  activeTab: SiteTab;
  setActiveTab: (tab: SiteTab) => void;
  onOpenQuickBook: (activity?: 'range' | 'majors' | 'putt' | 'darts') => void;
  onPrint?: () => void;
}

export default function Header({ 
  activeTab, 
  setActiveTab, 
  onOpenQuickBook,
  onPrint 
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: SiteTab; label: string; isSpecial?: boolean }[] = [
    { id: 'driving-range', label: 'Driving Range' },
    { id: 'majors-course', label: 'The Majors' },
    { id: 'putt-crazy', label: 'Putt Crazy' },
    { id: 'interactive-darts', label: 'Gran Darts' },
    { id: 'kitchen-bar', label: 'Blue Zenzer & Anthem' },
    { id: 'kids-parties', label: 'Kids Parties 🎈', isSpecial: true },
    { id: 'events', label: 'Group Events' },
  ];

  const handleNavClick = (tabId: SiteTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-emerald-900/95 backdrop-blur-md text-white border-b-4 border-slate-950 no-print transition-all">
      <div className="max-w-7xl xl:max-w-[1400px] 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        
        {/* Zone 1: Brand Wordmark */}
        <div 
          onClick={() => handleNavClick('home')}
          className="cursor-pointer py-1 shrink-0 transition-transform hover:scale-105"
        >
          <PlaygolfLogo textColor="text-white" />
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 text-xs font-display font-black uppercase tracking-wider shrink-0">
          {navLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`transition-colors whitespace-nowrap py-1 relative ${
                activeTab === item.id
                  ? 'text-yellow-300 border-b-2 border-yellow-400 font-black'
                  : item.isSpecial
                  ? 'text-yellow-200 hover:text-white font-black'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              {item.label}
              {item.isSpecial && activeTab !== 'kids-parties' && (
                <span className="absolute -top-1.5 -right-2 w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Action CTAs */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* If on Kids Parties, show the PDF Print button if available */}
          {activeTab === 'kids-parties' && onPrint && (
            <button
              onClick={onPrint}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-yellow-300 font-display font-black text-xs uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>PDF Brochure</span>
            </button>
          )}

          <button
            onClick={() => onOpenQuickBook('range')}
            className="px-4 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105 active:scale-95 flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>⚡ Quick Book</span>
          </button>

          {/* Mobile hamburger menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 bg-emerald-950 hover:bg-slate-900 text-white rounded-xl border-2 border-slate-950"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-emerald-950 border-t-2 border-slate-950 p-4 space-y-2 animate-fade-in font-display">
          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left py-2 px-3 rounded-lg text-xs font-black uppercase tracking-wider ${
              activeTab === 'home' ? 'bg-yellow-400 text-slate-950' : 'text-slate-100 hover:bg-emerald-900'
            }`}
          >
            🏠 Home Overview
          </button>

          {navLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-between ${
                activeTab === item.id
                  ? 'bg-yellow-400 text-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                  : 'text-slate-100 hover:bg-emerald-900'
              }`}
            >
              <span>{item.label}</span>
              {item.isSpecial && (
                <span className="text-[10px] bg-yellow-400 text-slate-950 px-2 py-0.5 rounded font-mono font-bold">
                  Party Planner Inside
                </span>
              )}
            </button>
          ))}

          <div className="pt-3 border-t border-emerald-900 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuickBook('range');
              }}
              className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 text-center"
            >
              ⚡ Instant Bay & Activity Booking
            </button>
            {onPrint && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onPrint();
                }}
                className="w-full py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 text-center flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4 text-yellow-400" />
                <span>PDF Print / Download</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
