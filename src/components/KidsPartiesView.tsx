import React, { useState } from 'react';
import BrochureView from './BrochureView';
import InteractivePlanner from './InteractivePlanner';
import { Target, Flag, Utensils, CalendarRange, Sparkles, Printer } from 'lucide-react';

interface KidsPartiesViewProps {
  onPrint: () => void;
  initialSubTab?: 'brochure' | 'planner';
}

export default function KidsPartiesView({ onPrint, initialSubTab = 'brochure' }: KidsPartiesViewProps) {
  const [partySubTab, setPartySubTab] = useState<'brochure' | 'planner'>(initialSubTab);
  const [selectedPackageId, setSelectedPackageId] = useState<string>('driving-range');

  const handleSelectPackageFromBrochure = (packageId: string) => {
    setSelectedPackageId(packageId);
    setPartySubTab('planner');
    setTimeout(() => {
      const el = document.getElementById('planner-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <div className="space-y-10 animate-fade-in">
      
      {/* Feature banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 text-white rounded-3xl border-4 border-slate-950 p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 bg-yellow-400 text-slate-950 border-2 border-slate-950 px-3.5 py-1 rounded-full text-xs font-black tracking-wider uppercase font-mono shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              <span>Northwick Park Kids Birthday HQ</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black font-display uppercase tracking-tight text-white">
              Putt Crazy & Range Kids Parties
            </h1>

            <p className="text-emerald-100 text-xs md:text-sm font-medium max-w-xl">
              Unforgettable birthday adventures! 1 hour of driving range practice (100 balls per bay), 18 holes of winding neon adventure golf, freshly baked hot meals, unlimited squash, and a dedicated party host.
            </p>
          </div>

          {/* Sub Navigation Switcher */}
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <div className="bg-emerald-950/80 p-2 rounded-2xl border-2 border-slate-950 flex gap-2 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              <button
                onClick={() => setPartySubTab('brochure')}
                className={`px-4 py-2.5 rounded-xl font-display font-black text-xs uppercase tracking-wider transition-all border-2 ${
                  partySubTab === 'brochure'
                    ? 'bg-yellow-400 text-slate-950 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    : 'bg-transparent text-white border-transparent hover:bg-emerald-900'
                }`}
              >
                📖 Package Details
              </button>
              <button
                onClick={() => setPartySubTab('planner')}
                className={`px-4 py-2.5 rounded-xl font-display font-black text-xs uppercase tracking-wider transition-all border-2 ${
                  partySubTab === 'planner'
                    ? 'bg-yellow-400 text-slate-950 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    : 'bg-transparent text-white border-transparent hover:bg-emerald-900'
                }`}
              >
                ⚡ Live Party Planner
              </button>
            </div>

            <button
              onClick={onPrint}
              className="px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white border-2 border-slate-950 font-display font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[4px_4px_0px_0px_rgba(250,204,21,1)] transition-transform hover:scale-105"
            >
              <Printer className="w-4 h-4 text-yellow-400" />
              <span>PDF / Print</span>
            </button>
          </div>
        </div>
      </div>

      {/* Feature quick-links bar */}
      <div className="bg-slate-50 border-3 border-slate-950 rounded-2xl py-3 px-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-black text-slate-950 font-mono uppercase tracking-wider">
          <span className="flex items-center gap-1.5">
            <Target className="w-4 h-4 text-emerald-700" />
            1 Hour Driving Range
          </span>
          <span className="flex items-center gap-1.5">
            <Flag className="w-4 h-4 text-blue-600" />
            18-Hole Putt Crazy
          </span>
          <span className="flex items-center gap-1.5">
            <Utensils className="w-4 h-4 text-emerald-700" />
            Meals & Drinks Included
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarRange className="w-4 h-4 text-slate-950" />
            Pre-Booking Required
          </span>
        </div>
      </div>

      {/* Main Party Sub-View */}
      {partySubTab === 'brochure' ? (
        <div className="animate-fade-in" id="packages-section">
          <BrochureView onSelectPackage={handleSelectPackageFromBrochure} />
        </div>
      ) : (
        <div className="animate-fade-in" id="planner-section">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
            <h2 className="text-3xl md:text-4xl font-black font-display text-slate-950 tracking-tight uppercase">
              Interactive Party Planner
            </h2>
            <p className="text-slate-600 text-sm font-medium">
              Configure guests, check date slot status, customize allergies, calculate exact package costs, and instantly compile a formal booking inquiry.
            </p>
          </div>

          <InteractivePlanner 
            initialPackageId={selectedPackageId} 
            onSetPackage={setSelectedPackageId}
          />
        </div>
      )}

    </div>
  );
}
