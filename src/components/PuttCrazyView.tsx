import React from 'react';
import { Sparkles, Users, Trophy, Heart, ShieldCheck, Check, ArrowRight } from 'lucide-react';

interface PuttCrazyViewProps {
  onOpenQuickBook: (activity?: 'range' | 'majors' | 'putt') => void;
  onNavigateToKidsParties: () => void;
}

export default function PuttCrazyView({ onOpenQuickBook, onNavigateToKidsParties }: PuttCrazyViewProps) {
  return (
    <div className="space-y-14 animate-fade-in">
      
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-emerald-900 text-white border-4 border-slate-950 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-yellow-400 text-slate-950 px-3 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            18 Holes of Glow & Glory
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black font-display uppercase tracking-tight text-white leading-tight">
            Putt Crazy Adventure Golf
          </h1>

          <p className="text-purple-100 text-sm md:text-base leading-relaxed">
            London’s most entertaining outdoor mini golf experience! Navigate crazy corkscrews, water hazards, ramps, loops, and glowing night obstacles. Suitable for all ages from 3 to 103 — no golfing experience required!
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={() => onOpenQuickBook('putt')}
              className="px-6 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              ⚡ Book Adventure Golf
            </button>
            <button
              onClick={onNavigateToKidsParties}
              className="px-6 py-3.5 bg-white hover:bg-slate-100 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              🎈 Book as a Kids Birthday Party
            </button>
          </div>
        </div>
      </div>

      {/* 2. Pricing & Ticket Cards */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-black uppercase text-purple-700 bg-purple-100 border border-purple-800 px-3 py-1 rounded-full">
            Tickets & Admissions
          </span>
          <h2 className="text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-2">
            Putt Crazy Ticket Options
          </h2>
          <p className="text-slate-600 text-sm">
            Putters, colored balls, and adventure scorecards provided with all entries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
          
          {/* Adult */}
          <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-slate-500">Ages 16+</span>
              <h3 className="font-display font-black text-xl uppercase text-slate-950 mt-1">Adult Ticket</h3>
              <div className="mt-3">
                <span className="text-3xl font-black font-display text-emerald-800">£9.95</span>
                <span className="text-xs text-slate-500 font-mono block">per player</span>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                1 full 18-hole adventure round. Perfect for friend get-togethers and date nights.
              </p>
            </div>
            <button
              onClick={() => onOpenQuickBook('putt')}
              className="w-full mt-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950"
            >
              Book Adult Ticket (£9.95)
            </button>
          </div>

          {/* Junior / Kids */}
          <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-slate-500">Under 16 (Kids)</span>
              <h3 className="font-display font-black text-xl uppercase text-slate-950 mt-1">Kids Ticket</h3>
              <div className="mt-3">
                <span className="text-3xl font-black font-display text-emerald-800">£6.95</span>
                <span className="text-xs text-slate-500 font-mono block">per child</span>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                Child-friendly lightweight putters in 4 custom height sizes.
              </p>
            </div>
            <button
              onClick={() => onOpenQuickBook('putt')}
              className="w-full mt-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950"
            >
              Book Kids Ticket (£6.95)
            </button>
          </div>

          {/* Family */}
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border-3 border-amber-500 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(217,119,6,1)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-amber-800 bg-amber-200 px-2 py-0.5 rounded">Best Family Value</span>
              <h3 className="font-display font-black text-xl uppercase text-slate-950 mt-1">Family Pass</h3>
              <div className="mt-3">
                <span className="text-3xl font-black font-display text-amber-900">£29.95</span>
                <span className="text-xs text-amber-700 font-mono block">2 Adults + 2 Kids</span>
              </div>
              <p className="text-xs text-slate-700 mt-2">
                Save £3.85 compared to individual tickets (£33.80 normal total). Additional children only £6.00 each.
              </p>
            </div>
            <button
              onClick={() => onOpenQuickBook('putt')}
              className="w-full mt-4 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Book Family Pass (£29.95)
            </button>
          </div>

          {/* Concessions / Students */}
          <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-slate-500">With Valid ID</span>
              <h3 className="font-display font-black text-xl uppercase text-slate-950 mt-1">Student / NHS</h3>
              <div className="mt-3">
                <span className="text-3xl font-black font-display text-emerald-800">£7.50</span>
                <span className="text-xs text-slate-500 font-mono block">per player</span>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                Available all day Monday through Thursday with student or Blue Light NHS card.
              </p>
            </div>
            <button
              onClick={() => onOpenQuickBook('putt')}
              className="w-full mt-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950"
            >
              Book Concession (£7.50)
            </button>
          </div>

        </div>
      </div>

      {/* 3. The Ultimate Combo Deal Card */}
      <div className="bg-white border-4 border-slate-950 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-3">
            <span className="text-xs font-mono font-black uppercase text-emerald-700 bg-emerald-100 border border-emerald-800 px-3 py-1 rounded-full">
              Why Choose Just One?
            </span>
            <h3 className="text-2xl md:text-3xl font-black font-display text-slate-950 uppercase tracking-tight">
              Range + Putt Crazy Ultimate Combo
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Warm up with 1 hour on our floodlit driving range (100 balls included), then walk over to challenge your crew on the 18-hole Putt Crazy adventure course! Massive discount compared to separate purchases.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Check className="w-4 h-4 text-emerald-600" />
                60 Mins Driving Range (100 Balls)
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Check className="w-4 h-4 text-emerald-600" />
                18 Holes Putt Crazy Adventure Golf
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Check className="w-4 h-4 text-emerald-600" />
                Clubs & Putters Included
              </div>
            </div>
          </div>

          <div className="md:col-span-4 bg-emerald-800 text-white p-6 rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-center space-y-3">
            <span className="text-xs font-mono uppercase text-emerald-200">Only</span>
            <div className="text-4xl font-black font-display text-yellow-300">
              £18.50
            </div>
            <span className="text-xs text-emerald-100 block font-medium">per person (save £8.50)</span>
            <button
              onClick={() => onOpenQuickBook('range')}
              className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Book Combo Deal
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
